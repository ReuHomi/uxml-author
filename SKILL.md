---
name: uxml-author
description: >
  Writes Unity UI Toolkit screens (.uxml and .uss) from a description, a sketch
  or HTML/CSS. Checks the layout with Yoga, the layout engine that Unity uses,
  and makes a browser preview, a C# binding draft and a name contract. Use when
  the user wants a UI Toolkit screen made, changed, reviewed or previewed
  without opening Unity. Not for uGUI (Canvas), IMGUI or work inside the Unity
  Editor.
compatibility: Requires Node.js 20 or later.
allowed-tools: Bash(node "${CLAUDE_SKILL_DIR}/scripts/preview.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/bind-csharp.mjs" *)
---

# Authoring Unity UI Toolkit screens

You write UXML and USS as text. A local renderer lays them out with Yoga and
reports what went wrong before anyone opens Unity. The preview follows Unity 6.7
(6000.7.0f1). Do the generate, check and preview steps in your turn. Do not
tell the person the steps or the commands.

## Rules

These rules apply for the full task.

- Do not write into the person's project unless they tell you to.
- Do not install or drive the Unity editor. This skill makes files.
- Do not guess Unity behaviour. Use the documents linked under "USS is not CSS".
- Do not rename an element that exists. Put a rename the person asks for in `renames`.
- Do not delete `ui-contract.md`. It keeps the retired names.
- Do not remove or change correct USS to remove a warning.
- Do not show a preview without its open problems. Say every problem the report still shows.
- Do not say that a result matches Unity when the exit code is 3 or 2.
- Tell the person that the C# is a draft to review, not working code.
- Never open `src/core.bundle.js`. It is a large generated build artifact with
  mangled names. Reading it gives you nothing.

## Before you start

Ask only what you cannot find. Put all questions in one message.

**Panel size.** Every `%` and every stretch uses it, and the run stops without
it. Look first for `m_ReferenceResolution` in the project's `PanelSettings`
asset. Otherwise ask, and offer 1920×1080 and 1080×1920.

**Where the files go.** By default, make files for the person to download. If
the working directory has `Assets/` or `.uxml` files, ask whether to write
there, and where.

**Scripts.** They are in this skill's directory, `${CLAUDE_SKILL_DIR}`. If that
text is not replaced with a path, use the directory that contains this file.

## The loop

1. Decide the element tree and the names from the description, sketch or files.
2. Write the UXML and USS as text.
3. Write a job file and run the check. Read the exit code and the report.
4. Fix what it found and run again, before you show anything.
5. Show the preview and the problems the report still shows.
6. Make a new preview when the files change, not when the person only asks a question.
7. When the layout is stable, run `bind-csharp.mjs` for the C# and the contract
   (read `reference/csharp.md` first).

```
node "${CLAUDE_SKILL_DIR}/scripts/preview.mjs" job.json
```
```json
{
  "uxml": "Inventory.uxml",
  "title": "Inventory",
  "panel": { "width": 1920, "height": 1080 },
  "theme": "runtime",
  "assets": { "Art/potion.png": "Art/potion.png" },
  "out": "preview.html"
}
```
The run finds stylesheets and templates from the UXML. `assets` is optional and
only for images the person gave. Use `"theme": "runtime"` for a game screen and
`"editor"` for an editor window. For `theme`, `assets`, image budgets and
`states`, read `reference/job-file.md`.

## Exit codes

| Code | Meaning | What you do |
| --- | --- | --- |
| 0 | ran, clean | continue |
| 1 | ran, found something | fix it, or tell the person if you cannot |
| 2 | **did not run** | nothing checked this output; say so before you show anything |
| 3 | ran, clean, but the preview may differ from Unity | an image over the embed budget, a property that moves boxes in Unity but is not laid out here, or text the default font cannot draw; name the parts to check in Unity |

The codes are 0–3. When more than one applies, 2 wins over 1, 1 over 3, and 3
over 0.

Code 3 is never about the UXML or USS. Do not edit the screen to remove it.

Code 2 usually means that `happy-dom` is missing (`npm install happy-dom` in the
skill directory), that the panel size is missing, or that the job asks for
something that cannot be applied; the message names it. A crash is also code 2.
A refusal writes no preview. If the run fails after the page was written, the
message says so. A `preview.html` that the message does not call new is from an
earlier run: do not show it as checked.

## What to do with a warning

Aim for a screen that is right in Unity, not for a report with no warnings.

- **Not USS** (such as `colour` or `font-family`): fix it. When the report says
  what to write instead, use that.
- **Not drawn, or not laid out, by this preview**, for valid USS: keep it.
  Never remove or change
  correct USS to make a warning go away.
- **Ignored here and in Unity**: do nothing.
- **Code 3**: do not say the result matches Unity. Name the parts the person
  must check in Unity.
- **Collapsed to zero size**: fix it. Usually a container or an `<ui:Image>` without a size or an image.

For every other report section, read `reference/report.md`.

## USS is not CSS

CSS habits give a layout that looks correct and is wrong. These eight do the most damage:

1. `flex-direction` defaults to **`column`**, not `row`.
2. `z-index` is available only from Unity 6.7 onward and stacks like CSS.
   Without it, overlap is determined by sibling order, with later elements on top.
3. Sizing is always `border-box`.
4. Margins do not collapse.
5. There are no bare text nodes. Text is the `text` attribute of a `Label`.
6. Type selectors are C# class names.
7. There are no `@keyframes`, only transitions.
8. Default theme rules lose to author rules at all specificities.

Give an `<ui:Image>` a `width` and `height`, or supply its image in `assets`.
Unity sizes an Image from its picture; this preview can do that only for an image it has.

For the full mapping, link these. Do not copy their tables:
[uss-reference.md](https://github.com/ReuHomi/uxml-preview/blob/main/docs/uss-reference.md),
[uss-vs-css.md](https://github.com/ReuHomi/uxml-preview/blob/main/docs/uss-vs-css.md),
[supported.md](https://github.com/ReuHomi/uxml-preview/blob/main/docs/supported.md),
[accuracy.md](https://github.com/ReuHomi/uxml-preview/blob/main/docs/accuracy.md).
Do not give accuracy numbers without their units; link `docs/accuracy.md`.

## What the preview is worth

- **Trust** the geometry of `VisualElement`, `Label`, `Button`, `Image`,
  `ScrollView`, `GroupBox`, `Box`, `TextField`, `Slider`, `SliderInt`, `Toggle`,
  `RadioButton`, `ProgressBar`, `TextElement` and `RepeatButton`, at the given
  panel size and theme.
- **Know what they leave out.** A `TextField` does not draw its caret or its
  selection. A `ScrollView` reserves the width of its scrollbar and does not draw
  it. A `RepeatButton` is bare text, as in Unity.
- **Do not trust** colour, borders and fonts as a match for Unity. Text width
  comes from a browser font.
- **Do not read sizes off the screen.** The view is scaled. Use the source.

Say so before you begin when a screen is mostly `MinMaxSlider`, `Foldout`,
`DropdownField` and the like: the preview will be almost empty for that screen.

## More detail

| File | Read it when |
| --- | --- |
| `reference/job-file.md` | you set `theme`, `assets`, `assetBudget`, `states` or `activeStates` |
| `reference/report.md` | the report has a section that this file does not explain |
| `reference/templates.md` | the UXML has `<ui:Template>` or `<ui:Instance>` |
| `reference/csharp.md` | you run `bind-csharp.mjs` or the person asks about the C# |
