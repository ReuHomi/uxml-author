# C# and the name contract

```
node "${CLAUDE_SKILL_DIR}/scripts/bind-csharp.mjs" bind.json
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
Use `renames` only for a rename that the person asked for.

| File | Owner | Note |
| --- | --- | --- |
| `*.Bindings.cs` | the generator | written again on every run |
| `*.cs` | the person | written once, then never changed |
| `ui-contract.md` | the generator | the names that C# uses |

## Names are a contract

`Q<T>("Name")` returns null instead of a compile error, so a moved name breaks
at runtime, far from the edit.

- Only elements with a `name` are bound. Name what code must reach.
- A removed element retires its row and the run exits 1. Tell the person which
  C# will get null.
- One name, one element. If a name occurs twice, the generator writes nothing
  and exits 1. Repeats inside an instantiated template are correct, so the
  contract reads the document before templates are expanded.
- If the contract cannot be parsed, the run stops at code 2 and writes nothing.

## The C# is a draft

`*.Bindings.cs` has the fields, the `Q<T>` lookups, event wiring, and a
`Require<T>` helper that names a missing element. Put nothing there by hand.

`*.cs` has `OnBound()` and one `partial void On…Clicked()` for each button.
**Behaviour goes here.** Write the person's logic into this file; a new run
cannot change it.

The generator does not choose an architecture. It wires only `Button.clicked`,
because only that event has a clear intent in the markup.

A button added after `*.cs` exists gets a declaration but no body. An
unimplemented partial method compiles to nothing with no message. The run
reports it; tell the person.
