// make.fun most-entrants meta bounty entry (Node 22, standard library only).
// BOUNTY.json lists the bounties we launched; the house counts their entrants.
// All this program does is make sure the list is not empty and hand it over.
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const src = join(process.env.MAKEFUN_BOT_DIR ?? '/bot', 'BOUNTY.json');
const dst = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = readFileSync(src, 'utf8');
const names = (JSON.parse(text) as { bounties?: string[] }).bounties ?? [];
if (names.length < 1) {
  console.error(`${src}: no bounty listed`);
  process.exit(1);
}
mkdirSync(dst, { recursive: true });
writeFileSync(join(dst, 'BOUNTY.json'), text);
console.log(`BOUNTY.json copied to ${dst} (${names.length} bounty)`);
