# Report sections

Each section means a different thing. Do not merge them when you tell the person.

**Not drawn by this preview.** `MinMaxSlider`, `Foldout`, `DropdownField` and other controls without a drawing here become a plain element. Without a size from the screen, their height is 0 and the elements below move up. Unity draws them. Valid properties that the preview does not paint, such as `text-shadow` or `transition`, are also here. The screen does not show that they are missing, so always tell the person.

**Not laid out by this preview.** Valid USS or UXML that changes size or
position in Unity but not here: `-unity-text-auto-size`, a rich text tag in a
`text` (drawn as plain characters), and Hangul, Han or Kana text in the default
font (Unity uses a fallback font). The run exits 3, and a zero-size or overflow
finding is marked as coming from this preview's layout. A font set with
`-unity-font-definition` removes the fallback-font warning in Unity, but this
preview cannot load a font asset, so the run stays at 3.

**Ignored here and in Unity.** Not a defect.

**Assets not yet present.** Normal while a UI is new. Drawn as a magenta hatch.
Do not show these as problems.

**Supplied for this preview only.** Images the person gave or you made. They
are not in the project and Unity does not show them. A supplied image removes
the renderer's own warning, so this line is the only record.

**Names that address more than one element.** Not a fault in the screen. A
template used twice has each inner `name` twice, as in Unity. It matters only
for C#: `Q<T>(name)` returns the first match, so `bind-csharp` refuses these
names. Tell the person it limits the code, not the screen.

**Collapsed to zero size.** A failure without a warning. Usually a container
whose children give it no height, or an element with no size and no content.
An `<ui:Image>` whose picture this preview does not have is not here: it is
under *Not laid out*, because Unity sizes it from the picture. A parent sized
only by such an image is not here either. An explicit `width: 0` or
`height: 0` stays here. Fix only these.
Two other causes of zero size are not defects and have their own sections:

**Hidden by `display: none`.** The element or an ancestor has `display: none`
in the final style (USS class, pseudo-state or inline style). It never changes
the exit code. The report gives the rule; check that each entry is intended,
because a wrong class also hides an element. `opacity: 0` and
`visibility: hidden` keep the size and are not in this section.

**Emptied by hidden children.** A shown element with no size of its own whose
children are all hidden, such as a tab container with all pages off. It does
not change the exit code. An element with explicit `width: 0` or `height: 0`,
or with one visible child, stays in *Collapsed*.

**Differs between Unity versions.** Values that Unity measured differently on
two versions. The preview draws one of them. It never changes the exit code; do
not start with it.
