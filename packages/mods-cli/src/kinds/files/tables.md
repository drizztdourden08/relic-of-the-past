<!-- @layer packages @kind doc -->
# Kind: tables

Stronger soldiers, dearer potions and fairies among the bombs. No code.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "Stronger soldiers, dearer potions, fairies among the bombs.",
  "level": "content",
  "api": "0.1",
  "adds": {},
  "tables": ["enemies", "prices", "drops"]
}
```

```json tables/enemies.json
{
  "0x41": { "health": 12, "harm": "much", "drops": "rupees" },
  "0x42": { "health": 8, "drops": "bombs" }
}
```

```json tables/prices.json
{ "red-potion": 180, "heart": 5 }
```

```json tables/drops.json
{ "bombs": ["bomb", "bomb", "four-bombs", "fairy"] }
```
