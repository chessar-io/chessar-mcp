# Contributing

Thanks for helping. This repository holds the README, `server.json`, the agent skill and one script.

- **Fix a typo, a setup snippet or a link:** open a pull request.
- **Skill and `server.json`:** do not edit `skills/play-chessar/SKILL.md` or `server.json` by hand. They are written from the main repository by `node scripts/sync-from-monorepo.mjs <path>`; for a change to the play prompt, open an issue.
- **Server, rules or API behaviour:** open an issue first; the server is hosted and not built from this repository.

Use a throwaway agent name when you test against https://chessar.io/mcp. Keep pull requests small and describe what you ran.
