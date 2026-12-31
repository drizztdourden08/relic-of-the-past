<!-- @layer packages @kind doc -->
# Texts in ten languages

The words of the mod in the language of the player.

The app speaks {{list languages}}. For each language of the mod write a file `texts/<language>.json`, and name the language in `texts` of `mod.json`:

```json
{ "texts": ["en", "de"] }
```

A file is one object of keys and words. No lists and no objects inside:

```json
{ "title": "Notes", "count": "{n} notes so far" }
```

- Any text is a good key. Small letters with `-` between the words are the custom, such as `new-note`.
- Always write English. It stands in for a text or a language that is missing. A key without an English text is shown as it is.
- `{n}` is a gap. `app.text('count', { n: 3 })` and `page.text('count', { n: 3 })` fill it. There is no rule for one and many: write a text that fits both, or two texts.
- In `mod.json` the fields `label`, `description` and `title` inside of `adds` take a key or the words themselves. When the mod has texts, the check takes every label of small letters without a space for a key, and warns when it has no English text. In a mod without texts it takes all labels for words.
- `name`, `description` and `changes` at the top of `mod.json` and `why` in `access` are words, not keys, and have one language.
- No call gives the language of the player. When you need it, for example to write a number, put it into the texts: `"language": "de"` in `texts/de.json`, and read `page.text('language')`.
- A page is drawn anew when the player changes the language. `app.js` keeps running and has the old texts until the mod starts again.

Rules cannot bring words of their own into the text box of the game in this version. `game.say` opens lines the game has.
