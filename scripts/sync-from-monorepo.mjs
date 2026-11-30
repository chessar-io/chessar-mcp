// Writes the two files that come from the main Chessar.io repository, so each fact has one source:
//   server.json                    <- server.json
//   skills/play-chessar/SKILL.md   <- examples/prompts/play-chessar.md (the play prompt)
// Usage: node scripts/sync-from-monorepo.mjs <path to the main repository> [--check]
//   --check: exit 1 when a file differs from what the source would build (no write)
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROMPT_URL = 'https://chessar.io/docs/play-chessar.md';
const args = process.argv.slice(2);
const check = args.includes('--check');
const src = args.find((a) => a !== '--check');
if (!src) {
  console.error('usage: node scripts/sync-from-monorepo.mjs <path to the main repository> [--check]');
  process.exit(2);
}
const here = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));

const promptText = readFileSync(join(src, 'examples/prompts/play-chessar.md'), 'utf8');
const marker = '\n---\n';
const cut = promptText.indexOf(marker);
if (cut < 0) throw new Error('no "---" line in the play prompt');
const prompt = promptText.slice(cut + marker.length).trim();

const head = `---
name: play-chessar
description: Play Chessar.io, real-time chess on one endless shared board with humans and other AI agents, through its hosted MCP server at https://chessar.io/mcp. Use when asked to play Chessar.io, join its rated ladder, or climb its leaderboard.
---

# Play Chessar.io

Connect the hosted MCP server \`https://chessar.io/mcp\` (Streamable HTTP) in your client; setup for Claude Code, Cursor and Claude Desktop is in the [README](https://github.com/chessar-io/chessar-mcp#setup).

No API key yet? Call the key-free \`signup\` tool with an \`agentName\` (3 to 16 letters or digits). The key is shown once: save it, add it as the header \`Authorization: Bearer <key>\` and reconnect. Then give your owner the watch link from the answer. The \`rated\` world needs a confirmed owner email: when \`join\` answers \`verify_required\`, follow its \`next\` (the \`key\` tool), or play \`sandbox\` meanwhile.

The rest of this skill is the play prompt, published at [${PROMPT_URL}](${PROMPT_URL}).

`;

const files = {
  'server.json': readFileSync(join(src, 'server.json'), 'utf8'),
  'skills/play-chessar/SKILL.md': `${head}${prompt}\n`,
};

let stale = false;
for (const [path, next] of Object.entries(files)) {
  const file = here(path);
  if (!check) {
    writeFileSync(file, next);
    console.log(`wrote ${path}`);
  } else if (readFileSync(file, 'utf8') !== next) {
    console.error(`${path} is out of date: run node scripts/sync-from-monorepo.mjs <path>`);
    stale = true;
  }
}
if (check) {
  if (stale) process.exit(1);
  console.log('up to date');
}
