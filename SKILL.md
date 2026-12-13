---
name: uxml-author
description: >
  Design Unity UI Toolkit screens from a description or a sketch and see them
  before Unity does. Produces .uxml, .uss, a C# scaffold and a name contract,
  plus a self-contained HTML preview rendered by the same Yoga layout engine
  Unity uses. Use whenever someone wants a Unity UI, a UXML layout, a USS
  stylesheet, a HUD, an inventory screen, a menu, a settings panel, or wants an
  existing UXML/USS changed, reviewed, or ported from HTML/CSS.
---

# Authoring Unity UI Toolkit screens

You write UXML and USS as text. A local renderer lays them out with Yoga — the
same engine UI Toolkit uses — and tells you what went wrong before anyone opens
Unity. You read that report, fix what it found, and hand the person a preview
they can open in a browser.

The person should experience one conversation. Generate, check, and preview
happen inside your turn; do not narrate the steps or make them learn commands.

## What comes out

| File | Owner | Note |
| --- | --- | --- |
| `*.uxml`, `*.uss` | you | the actual deliverable; this is what goes into Unity |
| `preview.html` | generated | a viewing window, not a deliverable |
| `*.Bindings.cs` | the generator | rewritten every run |
| `*.cs` | the person | written once, never touched again |
| `ui-contract.md` | the generator | the names C# depends on |

## Before you start

Ask only what you cannot find. If the conversation already answered something,
or a file in the project does, use that and move on. Put the remaining questions
in a single message rather than a sequence.

**Panel size.** Every `%` and every stretch is measured against it, so there is
no safe default and the tooling refuses to render without one. Look in the
project's `PanelSettings` asset for `m_ReferenceResolution` first; a file beats
a recollection. Otherwise ask, offering 1920×1080 and 1080×1920.

**Where the files go.** Default to producing files the person downloads. If the
working directory holds an `Assets/` folder or existing `.uxml` files, they are
probably running you inside a project — ask whether to write there, and where.
Never write into someone's project without being told to.

The scripts below live in this skill's own directory, not the project you're
working in — resolve them from there, not from the current working directory.
Installed as a plugin, `${CLAUDE_PLUGIN_ROOT}` is that directory.

## The loop

1. **Read the structure.** From a description, a sketch, or existing files.
   Decide the element tree and the names. Do not invent Unity behaviour you are
   unsure of — the reference documents below are the source.
2. **Write the UXML and USS as text.** There is no assembly API and you do not
   need one.
3. **Run the check.** Write a job file and run `scripts/preview.mjs`. Read the
   exit code and the report.
4. **Fix what it found**, and run again. Do this before showing anything.
5. **Show the person** the preview file and a short summary of anything the
   report still flags. Never hand over a preview whose problems you have not
   mentioned.
6. **Iterate** on their feedback. Regenerate the preview when the files change,
   not when they only ask a question.
7. **When the layout settles**, run `scripts/bind-csharp.mjs` for the C# and the
   contract.

```
node scripts/preview.mjs job.json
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
Stylesheets are found relative to the UXML and read automatically; `assets` is
optional and only for images the person supplied. A file named in `assets` that
does not exist stops the run with code 2, listing every such file; leave out
an image you do not have instead, and it is drawn as not yet present.

Images are embedded into the preview within a budget: 4 MB per file and 16 MB
in total by default, where 1 MB is 1024 × 1024 bytes on disk. A file over it is
left out of the preview, listed as over budget, and drawn as not yet present;
the source file is never converted or changed. To include a large background,
set `"assetBudget": { "perFileMB": 8, "totalMB": 32 }` in the job — either key
on its own is fine. A value that is not a positive number stops the run with
code 2.

```
node scripts/bind-csharp.mjs bind.json
```
```json
{
  "uxml": "Inventory.uxml",
  "className": "InventoryController",
  "outDir": ".",
  "contract": "ui-contract.md",
  "renames": { "UseButton": "ConfirmButton" }
}
```
`renames` is only for a rename the person actually asked for.

**Which theme.** Controls without a style of your own are drawn with one of
Unity's two default themes. For a game screen use `runtime`, the theme a new
PanelSettings asset gives a UIDocument; for an editor window or an inspector
tool use `editor`. Leave `theme` out and `runtime` is drawn. A name other than
`runtime` or `editor` stops the run with code 2 and no preview is written,
because the screen drawn would not be the one asked about. The first line of the
report and the top of the preview name the theme that was actually drawn; say
it when you show the result.

Runtime text is dark and nothing is painted behind the panel, as in a game:
the checkerboard behind the preview is that emptiness, not a background in the
UXML. Do not add a background to the screen to make the text readable on it.

**Checking a screen in a particular state.** Rules under `:hover`, `:active`,
`:focus`, `:checked`, `:disabled` and the like never apply in a plain run. To
judge the screen as it looks in one of those states, name it in the job:

```json
{
  "uxml": "Inventory.uxml",
  "panel": { "width": 1920, "height": 1080 },
  "states": { "#UseButton": ["hover", "active"] },
  "out": "preview-pressed.html"
}
```

`states` maps a USS selector to the states the elements it matches are in.
The selector picks elements as they are before any state is applied, so it
must not itself contain a state: `"#UseButton"`, not `"#UseButton:disabled"` —
the second matches nothing, even on a button with `enabled="false"`, and is
refused.
`activeStates` is a plain list of states every element is in at once, such as
`["disabled"]`. Both are optional; leave them out and nothing changes. A state
forced this way applies your `:state` rules to the element, and the core's own
look for that state where it has one (a forced `checked` draws a `Toggle`'s check
mark); a forced `disabled` is not dimmed, and its parts and children are not
marked disabled. Only `enabled="false"` written in the UXML dims, with its whole
subtree, so the dimmed look of a disabled control is not something `states` can
show. The
names are Unity's own pseudo-classes — `hover`, `active`, `inactive`, `focus`,
`disabled`, `enabled`, `checked` — and the list is always an array, even for
one state. The report's second line and the top of the preview name the
combination that was applied, so say it when you show the result.

The run refuses (code 2) rather than guess when the request cannot be honoured:
a value that is not an array, a name that is not a Unity state, a selector the
renderer cannot use, a selector that matches no element, or a theme the core
does not draw. Each of those would
otherwise produce a screen that looks checked and is not the one asked about.
Fix the job and run again.

Never open `src/core.bundle.js`. It is a generated build artifact of about
296 KB (5,153 lines) — not minified, but every identifier is mangled — and
reading it will cost you the conversation for nothing.

## Exit codes

| Code | Meaning | What you do |
| --- | --- | --- |
| 0 | ran, clean | carry on |
| 1 | ran, found something | fix it, or tell the person plainly if you cannot |
| 2 | **did not run** | nothing checked this output; say so before showing anything |
| 3 | ran, clean, but the preview may differ from Unity | an image was over the embed budget, or a property that moves boxes in Unity was not laid out, or text the default font cannot draw; say which parts to check in Unity, and do not edit the document for it |

The codes run 0–3. When several apply, 2 wins over 1, 1 over 3, and 3 over 0:
a defect alongside an over-budget image is a 1, because the defect is what
needs a fix.

Code 3 is never about the UXML or USS. It has three causes, and the report names
each one: an image over the embed budget (raise `assetBudget`, or tell the
person it is drawn as not yet present); a valid property that changes size or
position in Unity but that this preview does not lay out, such as
`-unity-text-auto-size` or a rich text tag in a `text` (the coordinates around
it are this preview's, not Unity's); and Hangul, Han or Kana text in the default
font, which Unity draws with a fallback font, so the box can differ in size. Do not edit the
screen to make code 3 go away. Never describe a code-3 result as matching Unity;
tell the person which parts to check in Unity.

Code 2 usually means `happy-dom` is missing (`npm install happy-dom`) or the
panel size is absent. It also means the job asked for something that cannot be
applied — a state, a theme or a budget it got wrong — and the message names which. And
it is what a crash looks like: an unexpected error is reported as code 2 with
the error itself, never as 1, because the run decided nothing. A refusal writes
no preview. If the run fails after the page was written, the message says so and
that file is not checked. If a `preview.html` is already at the output path and
the message does not say it was just written, it is from an earlier run and
nothing checked it against the current files; the message says so. Say that out loud, and do not show the old file as if it were
this run's. A file presented as if it were checked, when it was not, is the
failure this whole tool exists to prevent.

## Reading the report

The channels mean different things and must not be flattened together.

**Not drawn by this preview.** `MinMaxSlider`, `Foldout`, `DropdownField` and
other controls the renderer has no drawing for fall back to a plain element,
which means height 0 unless the screen gives them a size — they vanish from the
preview, and everything below them slides up. Unity draws them normally. Valid properties the preview does not
paint, such as `text-shadow` or `transition`, are listed here too. Nothing on
the screen marks their absence, so this list is the only trace. Always pass it
on.

**Not laid out by this preview.** Valid USS or UXML that changes size or
position in Unity and that this preview does not lay out — `-unity-text-auto-size`,
or a rich text tag in a `text`, which is drawn as plain characters — and Hangul,
Han or Kana text in the default font, which this preview lays out in the
default font while Unity draws it with a fallback font. The run exits 3, and any
zero-size or overflow finding is marked as coming from this preview's layout.
For the fallback font the report adds one line: a Unity font set with
`-unity-font-definition` removes that warning, but this preview cannot load a
font asset, so it will say so instead and the run stays at 3.

**Ignored here and in Unity.** Not a defect; Unity ignores these too.

### What to do with a warning

The report sorts every warning by what it is, and that decides what you do.
Aim for a screen that is right in Unity, not for a report with no warnings —
on this version a correct screen often has some.

- **Not USS** (a property or value USS does not have, such as `colour` or
  `font-family`): fix it. When the report says what to write instead, use that.
- **Not drawn, or not laid out, by this preview**, for valid USS: leave it in.
  It is the preview's limit, not the document's. Never remove or change
  correct USS to make a warning go away.
- **Ignored here and in Unity**: do nothing.
- **Code 3**: do not say the result matches Unity. Name the parts the person
  should check in Unity.

**Assets not yet present.** Normal while a UI is new. Drawn as a magenta hatch,
so the person can already see it. Do not present these as problems; burying a
normal state among failures teaches people to skim the whole report, and a
report nobody reads is the same as no report.

**Supplied for this preview only.** Images the person handed over. They are not
in the project and Unity will not show them. Resolving an asset makes the
renderer fall silent, so this line comes from our own bookkeeping — a supplied
image is the one case where helping could have quietly erased a warning.

If you draw or generate a placeholder image so the preview reads better, pass it
through `assets` like any other supplied file. It lands in the channel above and
is reported as absent from the project. Never let a placeholder imply the asset
exists — a preview that looks more finished than the project is the failure this
tool is built against, and it is the one case where trying to help removes a
warning the person needed.

**Names that address more than one element.** Not a fault in the screen. Once a
template is instantiated twice, every `name` inside it exists twice, and that is
correct UXML — Unity does the same. It matters only on the C# side, where
`Q<T>(name)` returns the first match, so `bind-csharp` refuses those names rather
than deriving fields that would all point at one element. Report it as a
constraint on the code, never as a broken screen.

**Collapsed to zero size.** A failure that raises no warning at all. Usually a
`<ui:Image>` with no size in the USS, or a container whose children could not
give it a height. Fix these — but only these. Zero size has two other causes
that are not defects, and they are reported apart so they are never "fixed"
by accident:

**Hidden by `display: none`.** The element, or one of its ancestors, is
`display: none` in the final applied style — a USS class, a pseudo-state such
as `:hover`, or an inline `style` all count. A deliberate state, so it never
changes the exit code. It is still always listed, with the rule that did it,
because a mistyped class hides an element just as well as an intended one. Read
the list and confirm each entry is meant; pass on any you cannot vouch for.
`opacity: 0` and `visibility: hidden` are not part of this: such an element
keeps its size and is judged like any other.

**Emptied by hidden children.** An element that is shown, has no size of its
own, and whose children are all hidden (or emptied in turn) — a tab container
with every page switched off, say. Not a defect and not in the exit code. If it
is not the state the person meant, the rules hiding its children are where to
look. An element with an explicit `width: 0` or `height: 0`, or with even one
visible child, stays in *Collapsed*.

`Differs between Unity versions` lists values Unity measured differently on two
versions, such as a `Button` with no text on the editor theme. The preview draws
one of them. It is not a problem and never changes the exit code; do not lead
with it. A control that merely uses the theme's defaults raises nothing.

## Screens assembled from more than one file

Real projects rarely keep a screen in one file. A reusable piece lives in its own
`.uxml` and the screen pulls it in:

```xml
<ui:Template name="Slot" src="Parts/ItemSlot.uxml" />
<ui:Instance template="Slot" name="slot-a">
  <ui:AttributeOverrides element-name="slot-label" text="Sword" />
</ui:Instance>
```

The preview follows those references, reads every document behind the screen, and
draws the result. Nothing extra is needed in the job file; give it the entry UXML
and the rest is found. Supply `templates` only to override where a specific one
comes from, the same way `sheets` works.

Four things are worth knowing before you write one.

**A mistyped `element-name` is the one thing here Unity does not catch.** Unity
applies an override that matches nothing in complete silence — the value simply
stays as it was, and the person hunts for a styling problem that is not there.
This is the single place where the preview tells them something the editor never
will. When the report names one, lead with it.

**An instance is a `TemplateContainer` in the hierarchy,** and that is what the
generated C# binds it as. Its `name` is yours to bind; the names *inside* the
template belong to that template's own file and its own controller. The contract
deliberately does not reach across that boundary.

**A missing template is not a missing stylesheet.** An unresolved `<Style src>`
leaves the screen unstyled; an unresolved template leaves whole regions absent.
The report says which, and both exit 1.

**Slots are placed as Unity 6.7 places them** (measured on 6000.7.0f1). A child
with `slot="X"` goes into the template's element with `slot-name="X"`; any other
child goes into the first element marked `content-container`. A `slot` the
template does not declare is a console error in Unity, and the child goes to the
content container: the report names it with the slots that exist, and it exits 1.

**Declare every template you instantiate.** Unity drops an `Instance` whose
`template` names no `<ui:Template>`, with all its children. A `<ui:Template>`
that gives only `path=` is not read by Unity 6.7 either: the instance shows the
text `Unknown Template: 'X'`. Use `src=`.

## USS is not CSS

Writing UXML with CSS reflexes fails quietly — the layout is plausible and
wrong. These eight cause the most damage:

1. `flex-direction` defaults to **`column`**, not `row`.
2. `z-index` exists only from Unity 6.7 and stacks like CSS. Without it, overlap
   is decided by sibling order, later on top.
3. Sizing is always `border-box`.
4. Margins do not collapse.
5. There are no bare text nodes. Text is the `text` attribute of a `Label`.
6. Type selectors are C# class names.
7. There are no `@keyframes`, only transitions.
8. Default theme rules lose to author rules regardless of specificity.

The full mapping lives in the renderer's repository and is kept current there:
`docs/uss-reference.md`, `docs/uss-vs-css.md`, `docs/supported.md`,
`docs/accuracy.md`. Link to those rather than restating them; a table copied by
hand goes stale and then lies.

Always give `<ui:Image>` an explicit `width` and `height`. Without them it
occupies nothing here, and supplying the image removes the warning without
making it appear.

## What the preview is worth

It is honest about layout and quiet about the rest.

- **Trust** the geometry of `VisualElement`, `Label`, `Button`, `Image`,
  `ScrollView`, `GroupBox`, `Box`, `TextField`, `Slider`, `SliderInt`, `Toggle`,
  `RadioButton`, `ProgressBar`, `TextElement` and `RepeatButton` (these are the
  controls the renderer draws), at the panel size given and on the theme drawn.
- **Know what they leave out.** A `TextField` does not draw its caret or its
  selection. A `ScrollView` reserves the width of its scrollbar and does not draw
  it. A `RepeatButton` is bare text, as it is in Unity; it does not look like a
  button.
- **Do not trust** colour, borders and fonts as a match for Unity — they are
  drawn, but never verified against it.
- **Text width** comes from a browser font, not from Unity's font asset. This is
  a known divergence.
- **Do not read sizes off the screen.** The view scales to fit and prints the
  factor; the source is where dimensions come from.

Say so before you begin when a screen is mostly `MinMaxSlider`, `Foldout`,
`DropdownField` and the like: the preview will be close to empty and worth
little for that screen. Warning afterwards, with a blank preview already on the
table, is worse than not offering.

## Names are a contract

The design will be redrawn several times. The names C# reaches for must not move
with it, because `Q<T>("Name")` returns null rather than failing to compile —
the break appears at runtime, far from the edit that caused it.

- Only elements with a `name` attribute are bound. Name what code needs to reach
  and leave decoration unnamed.
- Never rename an existing element on your own initiative. If the person asks
  for a rename, pass it in `renames` so the contract records it; an intended
  change and an accident should not look alike.
- Removing an element retires its row rather than deleting it, and exits 1. Tell
  the person which C# will start getting null.
- One name, one element. If a name appears twice the generator writes nothing
  and exits 1: `Q<T>()` returns the first match, so fields derived from a
  repeated name would all reach the same element while still compiling. Repeats
  are normal *inside* an instantiated template, which is why the contract reads
  the document unexpanded.
- If the contract cannot be parsed the run stops at code 2 and writes nothing.
  Do not "start over" by deleting it — that erases every retired name in it.

## The C# is a draft

Two files, one class.

`*.Bindings.cs` is regenerated every run: fields, the `Q<T>` lookups, event
wiring, and a `Require<T>` helper that names any element it cannot find instead
of throwing an anonymous null. Nothing anyone writes should live here.

`*.cs` is written once and then left alone, including through redesigns. It
holds `OnBound()` and a `partial void On…Clicked()` per button, with a draft
body. **This is where behaviour goes.** If the person asks for specific logic,
write it into this file — it is theirs to keep, and regeneration cannot reach
it.

Tell them plainly that the C# is a starting shape to review and change, not
working code. The generator knows what the UXML contains; it does not know what
their game means. It does not choose an architecture, and it wires only
`Button.clicked`, because that is the only event whose intent is unambiguous
from the markup.

A button added after their file exists gets a declaration but no body, and an
unimplemented partial method compiles away in silence. The run reports it; pass
that on.

## Do not

- Drive or install the Unity editor. This produces files.
- Write into someone's project without being asked.
- Restate the USS mapping tables. Link to them.
- Quote accuracy figures without their units. If unsure, link `docs/accuracy.md`
  instead of naming a number.
