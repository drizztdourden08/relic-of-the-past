<!-- @layer packages @kind doc -->
# Kind: music

One tone of your own for three songs. The folder `packs/music.msul` becomes one pack when the mod is packed. The tool writes a short sound file, `tone.wav`, for you to replace.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "CC0-1.0",
  "description": "A calm tone for a few places.",
  "level": "content",
  "api": "0.1",
  "adds": {
    "content": [{ "kind": "music", "file": "packs/music.msul" }]
  }
}
```

```json packs/music.msul/pack.json
{
  "version": 1,
  "meta": { "name": "My music", "author": "Somebody", "description": "", "createdAt": 0, "modifiedAt": 0 },
  "tracks": [
    {
      "trackNum": 2,
      "layers": [{ "id": "a", "name": "a", "mode": { "kind": "loop", "order": "single" }, "files": ["tone.wav"], "volume": 1 }]
    },
    {
      "trackNum": 3,
      "layers": [{ "id": "a", "name": "a", "mode": { "kind": "loop", "order": "single" }, "files": ["tone.wav"], "volume": 1 }]
    },
    {
      "trackNum": 7,
      "layers": [{ "id": "a", "name": "a", "mode": { "kind": "loop", "order": "single" }, "files": ["tone.wav"], "volume": 1 }]
    }
  ]
}
```
