// make.fun "most entrants" meta-bounty entry.
// Its only job: hand our bounty list to the grader's output folder.
import * as fs from "node:fs";
import * as path from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const text = fs.readFileSync(path.join(repoDir, "BOUNTY.json"), "utf8");
const list = (JSON.parse(text) as { bounties?: string[] }).bounties ?? [];
if (list.length < 1 || list.length > 100) {
  throw new Error(`BOUNTY.json should name 1 to 100 bounties, found ${list.length}`);
}

fs.mkdirSync(target, { recursive: true });
fs.writeFileSync(path.join(target, "BOUNTY.json"), text);
console.log("bounties named:", list.length);
