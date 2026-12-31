<!-- @layer packages @kind doc -->
# mod.json

Every field of the description, with its type and its limits.

The smallest `mod.json` that works:

```json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "",
  "level": "content",
  "api": "{{api}}",
  "adds": {}
}
```

A name that is not in these tables is refused, at every depth. That also holds for `$schema` and for comments. In a field name, `[]` stands for each entry of a list.

## Top fields

{{fields}}

## Field access

{{fields access}}

## Field needs

{{fields needs}}

## Field adds

`adds` holds the fields below. Each may be left out.

| Field | Topic |
|---|---|
| `adds.settings` | Settings |
| `adds.pages` | Pages and windows |
| `adds.actions` | Commands |
| `adds.hud`, `adds.values` | HUD pieces |
| `adds.content` | Packs inside a mod |
| `adds.colours` | Colours |

## Exact patterns

The patterns a text has to fit, as regular expressions:

{{patterns}}
