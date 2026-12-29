<!-- @layer renderer-design-system @kind doc -->
# Title face

The decorated serif for titles, for example the page and item names of the Relic menu. A HUD text picks it with
`"face": { "from": "font", "family": "title" }`.

There is no font file here yet. `title-font.css` names a serif of the system as a stand-in, so the menu looks right
until the file arrives.

## Adding the file

1. Put `relic-title.woff2` and its `LICENSE.txt` in this folder.
2. Add the face at the top of `title-font.css`:

```css
@font-face {
  font-family: 'Relic Title';
  src: url('./relic-title.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
  font-display: block;
}
```

`Relic Title` is already first in `--font-title`. Under `:lang(ja)` a Mincho face of the system draws Japanese. To put
the Latin letters of the new face there too, name `Relic Title` first in that list.
