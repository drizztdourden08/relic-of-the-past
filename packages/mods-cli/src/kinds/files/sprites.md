<!-- @layer packages @kind doc -->
# Kind: sprites

Red clothes for one enemy. The folder `packs/sprites.rspr` becomes one pack when the mod is packed.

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
          "#ffffff", "#f0c040", "#a85820", "#f0a068", "#282828",
          "#f05050", "#a01820", "#000000", "#ffffff", "#f0c040",
          "#a85820", "#f0a068", "#282828", "#f05050", "#a01820"
        ]
      }
    }
  ],
  "roomPatches": [],
  "previews": []
}
```
