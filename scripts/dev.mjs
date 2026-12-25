import { spawn } from "node:child_process";
import path from "node:path";

const isWindows = process.platform === "win32";
const binDir = path.join(process.cwd(), "node_modules", ".bin");
const tailwindBin = path.join(binDir, isWindows ? "tailwindcss.cmd" : "tailwindcss");
const nextBin = path.join(binDir, isWindows ? "next.cmd" : "next");

const cssArgs = [
  "-i",
  "./src/styles/tailwind.css",
  "-o",
  "./src/app/globals.css",
];

function runOnce(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      stdio: "inherit",
      shell: isWindows,
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} exited with code ${code}`));
    });
    child.on("error", reject);
  });
}

async function main() {
  // Compile Tailwind CSS once before launching Next.js so globals.css is ready immediately.
  await runOnce(tailwindBin, cssArgs);

  const cssWatcher = spawn(tailwindBin, [...cssArgs, "--watch"], {
    stdio: "inherit",
    shell: isWindows,
  });

  const nextServer = spawn(nextBin, ["dev"], {
    stdio: "inherit",
    shell: isWindows,
  });

  const shutdown = () => {
    cssWatcher.kill();
    nextServer.kill();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  nextServer.on("exit", (code) => {
    cssWatcher.kill();
    process.exit(code ?? 0);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
