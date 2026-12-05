// Next 16 static export writes RSC prefetch segments as nested folders
// (e.g. __next.sports/$d$slug/__PAGE__.txt) while the client requests the
// flat dotted name (__next.sports.$d$slug.__PAGE__.txt). Copy each nested
// segment file to its flat name so prefetching works on any static host.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) flatten(dir, full, entry.name);
    else if (entry.name !== "_next") walk(full);
  }
}

function flatten(baseDir, segDir, prefix) {
  for (const entry of fs.readdirSync(segDir, { withFileTypes: true })) {
    const full = path.join(segDir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) flatten(baseDir, full, name);
    else {
      const target = path.join(baseDir, name);
      if (!fs.existsSync(target)) {
        fs.copyFileSync(full, target);
        copied++;
      }
    }
  }
}

walk(root);
console.log(`flatten-segments: wrote ${copied} prefetch segment files`);
