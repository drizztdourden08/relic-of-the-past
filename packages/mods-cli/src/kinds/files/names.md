<!-- @layer packages @kind doc -->
# Kind: names

Other names for the things of the game, in as many languages as you like. The folder `packs/names.rnames` becomes one pack when the mod is packed.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "CC0-1.0",
  "description": "Other names for a few items.",
  "level": "content",
  "api": "0.1",
  "adds": {
    "content": [{ "kind": "names", "file": "packs/names.rnames" }]
  }
}
```

```json packs/names.rnames/names.json
{
  "format": 1,
  "id": "my-names",
  "title": "My names",
  "author": "Somebody",
  "version": "1.0.0",
  "description": "",
  "languages": [
    { "key": "en", "label": "English", "family": "en" },
    { "key": "de", "label": "Deutsch", "family": "de" }
  ],
  "declares": [],
  "values": {
    "en": {
      "bow": { "base": "Longbow" },
      "lamp": { "base": "Lantern" }
    },
    "de": {
      "bow": { "base": "Langbogen", "grammar": { "gender": "m" } },
      "lamp": { "base": "Laterne", "grammar": { "gender": "f" } }
    }
  }
}
```
