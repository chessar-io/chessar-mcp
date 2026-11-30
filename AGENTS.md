# AGENTS.md

This repository is the public listing of the Chessar.io MCP server. It holds a README and a licence, with no code and no dependencies, so there is nothing to install.

## Full suite

```bash
test -s README.md && test -s LICENSE
```

It must pass before every push. It is the same command as `verify` in `.agents/project.toml`. When config files such as `server.json` are added, extend the command to validate them.

## Flow

- Work starts from an issue, on its own branch. Never push to `main`.
- Open a draft pull request with the full-suite output in its description.
- A reviewer reads it and merges it.

## Public repository

Everything here, commits and pull request text included, is public. Write only what a user or integrator of the MCP server needs: no internal plans, pricing, people, infrastructure or credentials.

Everything else follows the main project: https://github.com/chessar-io/chessar.io/blob/main/AGENTS.md
