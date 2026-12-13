# Screens made from more than one file

```xml
<ui:Template name="Slot" src="Parts/ItemSlot.uxml" />
<ui:Instance template="Slot" name="slot-a">
  <ui:AttributeOverrides element-name="slot-label" text="Sword" />
</ui:Instance>
```

The preview follows these references and reads every document. Give the job
only the entry UXML. Use `templates` in the job only to change where one
template comes from, as `sheets` does for stylesheets.

**A wrong `element-name` is the one error Unity does not show.** Unity ignores an
override that matches nothing, with no message. When the report names one, say
it first.

**An instance is a `TemplateContainer`**, and the C# binds it as one. Its `name`
belongs to this screen. The names inside the template belong to the template's
own file and controller; the contract does not include them.

**A missing template is not a missing stylesheet.** A missing `<Style src>`
leaves the screen without style; a missing template leaves areas empty. The
report says which. Both exit 1.

**Slots are placed as Unity 6.7 places them** (measured on 6000.7.0f1). A child
with `slot="X"` goes into the element with `slot-name="X"`; another child goes
into the first element marked `content-container`. A `slot` that the template
does not declare is a console error in Unity, and the child goes to the content
container. The report lists it alongside the available slots and exits with
code 1.

**Do not put an `Instance` in another `Instance`.** When the children of an
`Instance` hold another `Instance`, directly or inside a wrapper element, Unity
finds none of the outer template's slots. Each slot child goes to the content container, and Unity logs
`Slot 'X' was not found` with an empty slot list. The report shows this error
and the run exits with code 1. To fill a slot with a template, put the inner `Instance`
in the outer template's own file.

**Declare every template you use.** Unity drops an `Instance` whose `template`
does not match any `<ui:Template>`, along with all its children. A
`<ui:Template>` that specifies only `path=` is not read by Unity 6.7 either;
the instance shows the text
`Unknown Template: 'X'`. Use `src=`.
