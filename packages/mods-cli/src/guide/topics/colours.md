<!-- @layer packages @kind doc -->
# Colours

Other colours for the app.

{{fields adds.colours}}

```json
{ "adds": { "colours": { "primary": "#58c4e8", "gradient-from": "#102a38", "gradient-to": "#0a0d0f" } } }
```

`primary`, `secondary` and `tertiary` have to be bright enough to read on, a relative luminance of 0.18 or more. The app chooses dark or light words on them by itself. The gradient may be dark. Write the letters of a colour small, `#58c4e8`.

The game itself keeps its colours. To change those, take a pack of the kind `"sprites"` or a rule that writes to the colours in memory.
