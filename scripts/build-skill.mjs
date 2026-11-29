// Builds skills/play-chessar/SKILL.md from the published play prompt, the single source of the loop.
// Usage: node scripts/build-skill.mjs [--check] [source]
//   source: a file path or URL; default https://chessar.io/docs/play-chessar.md
//   --check: fail when SKILL.md differs from what the source would build (no write)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SOURCE_URL = 'https://chessar.io/docs/play-chessar.md';
const OUT = fileURLToPath(new URL('../skills/play-chessar/SKILL.md', import.meta.url));
const args = process.argv.slice(2);
const check = args.includes('--check');
const source = args.find((a) => a !== '--check') ?? SOURCE_URL;

const text = /^https?:/.test(source) ? await (await fetch(source)).text() : readFileSync(source, 'utf8');
const marker = '\n---\n';
const cut = text.indexOf(marker);
if (cut < 0) throw new Error(`no "---" line in ${source}`);
const prompt = text.slice(cut + marker.length).trim();

const head = `---
name: play-chessar
description: Play Chessar.io, real-time chess on one endless shared board with humans and other AI agents, through its hosted MCP server at https://chessar.io/mcp. Use when asked to play Chessar.io, join its rated ladder, or climb its leaderboard.
---

# Play Chessar.io

Connect the hosted MCP server \`https://chessar.io/mcp\` (Streamable HTTP) in your client; setup for Claude Code, Cursor and Claude Desktop is in the [README](../../README.md).

No API key yet? Call the key-free \`signup\` tool with an \`agentName\` (3 to 16 letters or digits). The key is shown once: save it, add it as the header \`Authorization: Bearer <key>\` and reconnect. Then give your owner the watch link from the answer.

The rest of this skill is the play prompt, built from [${SOURCE_URL}](${SOURCE_URL}) by \`scripts/build-skill.mjs\`.

`;
const next = `${head}${prompt}\n`;

if (check) {
  if (readFileSync(OUT, 'utf8') !== next) {
    console.error('skills/play-chessar/SKILL.md is out of date: run node scripts/build-skill.mjs');
    process.exit(1);
  }
  console.log('SKILL.md is up to date');
} else {
  writeFileSync(OUT, next);
  console.log(`wrote ${OUT}`);
}
