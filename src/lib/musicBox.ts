/**
 * Gentle, dreamy romantic music-box synthesizer built with the Web Audio API.
 * Plays a soft lullaby-like arpeggio in F major with no external audio files.
 * Always starts muted/stopped until the user explicitly toggles it on.
 */

// Notes (Hz) for a warm romantic music box progression: Fmaj7 -> Dm7 -> Bbmaj7 -> C7sus4
const MELODY_SEQUENCE: Array<{ freq: number; beat: number; dur: number; amp: number }> = [
  // Bar 1: Fmaj7
  { freq: 349.23, beat: 0, dur: 1.9, amp: 0.09 },
  { freq: 440.0, beat: 0.65, dur: 1.6, amp: 0.07 },
  { freq: 523.25, beat: 1.3, dur: 1.6, amp: 0.075 },
  { freq: 659.25, beat: 1.95, dur: 2.1, amp: 0.08 },
  { freq: 523.25, beat: 2.6, dur: 1.4, amp: 0.06 },
  { freq: 440.0, beat: 3.25, dur: 1.4, amp: 0.055 },

  // Bar 2: Dm7
  { freq: 293.66, beat: 4, dur: 2.0, amp: 0.085 },
  { freq: 440.0, beat: 4.65, dur: 1.5, amp: 0.065 },
  { freq: 523.25, beat: 5.3, dur: 1.5, amp: 0.07 },
  { freq: 698.46, beat: 5.95, dur: 2.1, amp: 0.085 },
  { freq: 659.25, beat: 6.65, dur: 1.6, amp: 0.07 },
  { freq: 523.25, beat: 7.3, dur: 1.4, amp: 0.06 },

  // Bar 3: Bbmaj7
  { freq: 233.08, beat: 8, dur: 2.2, amp: 0.08 },
  { freq: 349.23, beat: 8.65, dur: 1.5, amp: 0.065 },
  { freq: 440.0, beat: 9.3, dur: 1.6, amp: 0.07 },
  { freq: 587.33, beat: 9.95, dur: 2.1, amp: 0.082 },
  { freq: 523.25, beat: 10.65, dur: 1.5, amp: 0.065 },
  { freq: 440.0, beat: 11.3, dur: 1.4, amp: 0.055 },

  // Bar 4: C9sus4 -> C7 resolve
  { freq: 261.63, beat: 12, dur: 2.2, amp: 0.08 },
  { freq: 392.0, beat: 12.65, dur: 1.5, amp: 0.065 },
  { freq: 523.25, beat: 13.3, dur: 1.6, amp: 0.072 },
  { freq: 587.33, beat: 13.95, dur: 1.5, amp: 0.07 },
  { freq: 523.25, beat: 14.65, dur: 1.9, amp: 0.075 },
  { freq: 440.0, beat: 15.3, dur: 1.6, amp: 0.06 },
];

const BEAT_MS = 620;
const LOOP_LENGTH_BEATS = 16;

class RomanticMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private loopTimer: number | null = null;
  private playing = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Gentle dreamy echo for music-box sparkle
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.setValueAtTime(0.34, this.ctx.currentTime);

      const feedback = this.ctx.createGain();
      feedback.gain.setValueAtTime(0.28, this.ctx.currentTime);

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1900, this.ctx.currentTime);

      this.delayNode.connect(filter);
      filter.connect(feedback);
      feedback.connect(this.delayNode);
      filter.connect(this.masterGain);
    }
    return this.ctx;
  }

  private playNote(freq: number, startTime: number, durationSec: number, amp: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    const delay = this.delayNode;
    if (!ctx || !master || !delay) return;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    // Subtle bell shimmer overtone
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(amp, startTime + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);

    env.connect(master);
    env.connect(delay);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + durationSec + 0.08);
    overtone.stop(startTime + durationSec + 0.08);
  }

  private scheduleLoop(): void {
    if (!this.playing || !this.ctx) return;
    const now = this.ctx.currentTime + 0.06;
    for (const note of MELODY_SEQUENCE) {
      const start = now + (note.beat * BEAT_MS) / 1000;
      this.playNote(note.freq, start, note.dur, note.amp);
    }
    this.loopTimer = window.setTimeout(
      () => this.scheduleLoop(),
      LOOP_LENGTH_BEATS * BEAT_MS
    );
  }

  async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.playing) return true;
    this.playing = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.75, now + 0.6);

    this.scheduleLoop();
    return true;
  }

  stop(): void {
    this.playing = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
  }
}

export const musicBox = new RomanticMusicBox();
