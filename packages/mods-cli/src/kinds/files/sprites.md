<!-- @layer packages @kind doc -->
# Kind: sprites

Other colours for one enemy. The folder `packs/sprites.rspr` becomes one pack when the mod is packed.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "CC0-1.0",
  "description": "One kind of enemy wears red.",
  "level": "content",
  "api": "0.1",
  "adds": {
    "content": [{ "kind": "sprites", "file": "packs/sprites.rspr" }]
  }
}
```

```json packs/sprites.rspr/sprites.json
{
  "format": "rotp-sprites",
  "formatVersion": 1,
  "id": "my-sprites",
  "name": "My sprites",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "CC0-1.0",
  "description": "",
  "replacements": [
    {
      "target": "target-green-soldier",
      "cells": [],
      "palettes": {
        "row5": [
          "#2a0505", "#380707", "#450808", "#530a0a", "#610c0c",
          "#6f0d0d", "#7d0f0f", "#8b1111", "#991212", "#a71414",
          "#b51616", "#c21717", "#d01919", "#de1b1b", "#ec1c1c"
        ]
      }
    }
  ],
  "roomPatches": [],
  "previews": []
}
```
