<!-- @layer packages @kind doc -->
# Kind: language

A pack you made in the app travels inside the mod. Export it from the Language Studio, then make the mod with `--pack <file>`. The tool copies the file to `packs/language.rlang`.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "CC0-1.0",
  "description": "Another language.",
  "level": "content",
  "api": "0.1",
  "adds": {
    "content": [{ "kind": "language", "file": "packs/language.rlang" }]
  }
}
```
