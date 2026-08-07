import { spawn } from "node:child_process";

const child = spawn(
  "C:\\Users\\Kalyar Traders\\AppData\\Roaming\\npm\\node_modules\\@anthropic-ai\\claude-code\\bin\\claude.exe",
  ["--version"]
);

child.stdout.on("data", (d) => console.log("STDOUT:", d.toString()));
child.stderr.on("data", (d) => console.log("STDERR:", d.toString()));
child.on("close", (c) => console.log("EXIT:", c));
