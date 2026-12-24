# uxml-author

An agent skill that designs Unity UI Toolkit screens and previews the layout without Unity.
This file is for agents that change this repository. `SKILL.md` is the product: it is for agents that use the skill.

External contributors: read `CONTRIBUTING.md` first.

This file is the only copy of the rules. `CLAUDE.md` only imports it.

## Commands

Use Node 20 or newer.

- `npm ci` installs the dependencies.
- `npm test` runs all five suites. A change is done when it passes.
- `node tests/<suite>.mjs` runs one suite: `conditions`, `exitcodes`, `svg`, `binding` or `docs`.

## Language

- Write reports to the repository owner in Korean: progress updates, investigation results, completion reports and questions. Report to other contributors in their own language.
- Write everything in the repository in English: code, comments, commit messages and documents.

## Rules

- Keep the skill to UI Toolkit. Do not add uGUI or IMGUI.
- Do not edit `src/core.bundle.js` by hand. Regenerate it with `scripts/build-core-bundle.mjs` from a published `uxml-preview` version.
- Do not add `esbuild` or `uxml-preview` to the dependencies. Plugin install runs `npm ci` on the user's machine.
- Do not fix render results here. Rendering belongs to the core, `uxml-preview`.
- Keep the exit codes distinct: 0 clean, 1 defect found, 2 did not run, 3 clean but the preview may differ from Unity.
- Keep `SKILL.md` at 12,000 characters or less. Put details in `reference/` and link each file from `SKILL.md`.
- When you change `SKILL.md`, `reference/` or the scripts, run `node tests/docs.mjs`. It checks the sentences against the code.
- Write the test first. Break the behavior on purpose and confirm that the test fails.
- List a claim that no test covers as unverified in `docs/verification.md`.
- Get approval from the owner before you merge, tag or release.
- Do not add real names, email addresses or local paths to commits, pull requests or issues.
