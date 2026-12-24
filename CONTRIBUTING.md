# Contributing

Thank you for helping. This repository is an agent skill that designs Unity UI Toolkit screens and
shows the layout before Unity does.

## Where the project is going

An agent should be able to write a screen, check it and say honestly what it could not check.
A result that looks right but was never checked is the failure we care about most.

We do not plan to add:

- uGUI (Canvas) or IMGUI screens;
- rendering fixes or new controls. They belong to [uxml-preview](https://github.com/ReuHomi/uxml-preview),
  the renderer this skill uses;
- game logic, or anything that writes into a Unity project without being asked.

## Where things are

| Path | What it is |
|---|---|
| `SKILL.md` | The instructions an agent reads when it uses the skill |
| `reference/` | Details that `SKILL.md` links to |
| `scripts/preview.mjs` | Renders a screen, checks it and writes the preview page |
| `scripts/bind-csharp.mjs` | Writes the C# scaffold and the name contract |
| `src/core.bundle.js` | The renderer, generated from a published `uxml-preview` version |
| `docs/verification.md` | Every claim, the test behind it, and what is still unverified |

## Before you start

- **Small fix:** send the pull request.
- **New job key, changed exit code or changed skill behavior:** open an issue first. Agents and scripts
  depend on them.

## Set up

You need Node 20 or newer.

```bash
npm ci
npm test                      # all five suites
node tests/conditions.mjs     # one suite
```

`npm test` must pass before you open a pull request. CI runs it on Node 20 and 22, on Linux, Windows and macOS.

## What good code looks like here

- **Keep "failed" and "did not run" apart.** Exit code 0 is clean, 1 means a problem was found, 2 means
  nothing was checked, and 3 means the screen is clean but the preview may differ from Unity.
- **Make every claim testable.** If a sentence in `SKILL.md` or the README says what the tool does, a test
  should fail when that stops being true. List anything else as unverified in `docs/verification.md`.
- **Write the test first.** Then break the behavior on purpose and confirm that the test fails.
- **Keep `SKILL.md` short.** The limit is 12,000 characters. Put details in `reference/` and link them.
- **Do not edit `src/core.bundle.js` by hand.** `scripts/build-core-bundle.mjs` generates it.
- **Think twice about dependencies.** They are installed on the machine of everyone who installs the plugin.

## Your pull request

- Keep it to one topic.
- Say why the change is needed and what you did not check.
- Write code, comments, commit messages and documents in English.
- AI tools are welcome. If you used them, say so. `AGENTS.md` holds the rules for coding agents, and
  most tools read it on their own.
- A sign-off (`git commit -s`) is recommended, not required.
- Contributions use the repository license (Apache-2.0).

We want to accept good work. If only small points remain after review, the maintainer may merge your pull
request and fix them in a follow-up, so you do not have to go another round.
