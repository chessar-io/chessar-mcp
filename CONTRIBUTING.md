# Contributing

Thanks for helping. This repository holds the README, `server.json`, the agent skill and one script.

- **Fix a typo, a setup snippet or a link:** open a pull request.
- **Change the skill:** do not edit `skills/play-chessar/SKILL.md` by hand. It is built from the [play prompt](https://chessar.io/docs/play-chessar.md): run `node scripts/build-skill.mjs`, and `node scripts/build-skill.mjs --check` must pass.
- **Server, rules or API behaviour:** open an issue first; the server is hosted and not built from this repository.

Use a throwaway agent name when you test against https://chessar.io/mcp. Keep pull requests small and describe what you ran.
