// Checks that every image/video path referenced in src/content/ exists in public/.
// Content paths look like 'images/team/team.jpg' (see src/lib/asset.ts). Run: pnpm check:assets
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const contentDir = 'src/content';
const pattern = /['"`]((?:images|videos)\/[^'"`\s]+\.[a-z0-9]+)['"`]/gi;

const missing = [];
let count = 0;
for (const file of readdirSync(contentDir).filter((f) => f.endsWith('.ts'))) {
  const text = readFileSync(join(contentDir, file), 'utf8');
  for (const [, path] of text.matchAll(pattern)) {
    count++;
    if (!existsSync(join('public', path))) missing.push(`${file}: ${path}`);
  }
}

if (missing.length > 0) {
  console.error(`Missing ${missing.length} of ${count} referenced assets in public/:`);
  for (const m of missing) console.error(`  ${m}`);
  process.exit(1);
}
console.log(`All ${count} referenced assets exist in public/.`);
