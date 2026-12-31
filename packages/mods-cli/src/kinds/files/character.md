<!-- @layer packages @kind doc -->
# Kind: character

A pack you made in the app travels inside the mod. Export it from the Character Studio, then make the mod with `--pack <file>`. The tool copies the file to `packs/character.rsp`.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "CC0-1.0",
  "description": "Another look for the character you play.",
  "level": "content",
  "api": "0.1",
  "adds": {
    "content": [{ "kind": "character", "file": "packs/character.rsp" }]
  }
}
```
