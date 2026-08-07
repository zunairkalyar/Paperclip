import fs from "node:fs";
import path from "node:path";

function walk(dir) {
  try {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      try {
        const stat = fs.statSync(p);
        if (stat.isDirectory() && !f.startsWith(".")) {
          walk(p);
        } else if (f.endsWith(".js") && p.includes("acpx")) {
          const content = fs.readFileSync(p, "utf8");
          if (content.includes('command: "cmd.exe"') && !content.includes('command.includes(" ")')) {
            const patched = content.replace(
              /command:\s*"cmd\.exe",\s*args:\s*\[\s*"\/d",\s*"\/s",\s*"\/c",\s*command\s*\]/g,
              'command: "cmd.exe", args: ["/d", "/s", "/c", command.includes(" ") && !command.startsWith(\'"\') ? `"${command}"` : command]'
            );
            if (patched !== content) {
              fs.writeFileSync(p, patched, "utf8");
              console.log("[acpx-patch] Patched file:", p);
            }
          }
        }
      } catch {}
    }
  } catch {}
}

walk("node_modules");
console.log("[acpx-patch] Completed acpx path quoting patch.");
