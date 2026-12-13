# Job file options

## theme

Controls without your own style use one of Unity's two default themes. For a
game screen use `runtime`, the theme a new PanelSettings asset gives a
UIDocument. For an editor window or an inspector tool use `editor`. If you leave
`theme` out, `runtime` is drawn. A name other than `runtime` or `editor` stops
the run with code 2 and no preview is written. The first line of the report and
the top of the preview name the theme that was drawn; say it when you show the
result.

Runtime text is dark and nothing is painted behind the panel, as in a game. The
checkerboard behind the preview is that empty area, not a background in the
UXML. Do not add a background to make the text readable.

## assets

A file named in `assets` that does not exist stops the run with code 2 and the
message lists every such file. If you do not have an image, leave it out: it is
drawn as not yet present.

Images are embedded into the preview within a budget: 4 MB per file and 16 MB
in total by default, where 1 MB is 1024 × 1024 bytes on disk. A file over the
budget is left out, listed as over budget, and drawn as not yet present. The
source file is never changed. For a large background, set
`"assetBudget": { "perFileMB": 8, "totalMB": 32 }`; one key alone is also
correct. A value that is not a positive number stops the run with code 2.

An `.svg` goes through the core's static SVG check before it is embedded. An
accepted file gives the `<ui:Image>` its natural size, as in Unity. A refused
file is not drawn; the report gives the core's reason (such as
`unsafe: script`). With no size in the USS, the run then exits 3; with a size,
the layout does not depend on the file.

If you make a placeholder image, pass it through `assets` like a supplied file.
The report then lists it as not in the project. Never let a placeholder show an
asset as present when it is not.

## states and activeStates

Rules under `:hover`, `:active`, `:focus`, `:checked`, `:disabled` and the like
never apply in a plain run. To see the screen in one of those states, name it
in the job:

```json
{
  "uxml": "Inventory.uxml",
  "panel": { "width": 1920, "height": 1080 },
  "states": { "#UseButton": ["hover", "active"] },
  "out": "preview-pressed.html"
}
```

`states` maps a USS selector to the states of the elements it matches. The
selector matches elements before any state is applied, so it must not contain a
state: `"#UseButton"`, not `"#UseButton:disabled"`. The second form matches
nothing and the run refuses it.
`activeStates` is a list of states that every element is in, such as
`["disabled"]`. Both are optional.

A forced state applies your `:state` rules and the core's own look for that
state where it has one (a forced `checked` draws a `Toggle`'s check mark).
A forced `disabled` is not dimmed. Only `enabled="false"` written in the UXML
dims, with its whole subtree. The
names are Unity's own pseudo-classes — `hover`, `active`, `inactive`, `focus`,
`disabled`, `enabled`, `checked` — and the value is always an array, also for
one state. The second line of the report and the top of the preview name the
states applied; say them when you show the result.

The run refuses (code 2) a value that is not an array, a name that is not a
Unity state, a selector the renderer cannot use, or a selector that matches no
element. Fix the job and run again.
