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
container. The report names it with the slots that exist, and the run exits 1.

**Declare every template you use.** Unity drops an `Instance` whose `template`
names no `<ui:Template>`, with all its children. Unity 6.7 does not read a
`<ui:Template>` that has only `path=`; the instance shows the text
`Unknown Template: 'X'`. Use `src=`.
