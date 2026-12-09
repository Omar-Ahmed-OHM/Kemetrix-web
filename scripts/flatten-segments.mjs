// Next.js static export writes segment prefetch payloads as nested folders
// (e.g. out/login/__next.login/__PAGE__.txt), but the client router requests
// them with dot-joined names (out/login/__next.login.__PAGE__.txt).
// A plain static host (Hostinger/Apache) can't map one to the other, so we
// copy each payload to the flat name the client asks for.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const flat = join(dir, `${name}.${relative(p, file).split(sep).join(".")}`);
        copyFileSync(file, flat);
        copied++;
      }
    } else {
      walk(p);
    }
  }
}

walk(OUT);
console.log(`flatten-segments: copied ${copied} prefetch payload(s)`);
