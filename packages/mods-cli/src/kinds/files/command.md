<!-- @layer packages @kind doc -->
# Kind: command

A command that runs code. The player finds it in the search, in the menu and in the bar at the top.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "Rolls a die.",
  "level": "boxed",
  "api": "0.1",
  "adds": {
    "actions": [
      { "id": "roll", "label": "roll", "description": "roll-more", "icon": "dices", "in": ["menu", "title-bar"] }
    ]
  },
  "app": "app.js",
  "texts": ["en", "de"]
}
```

```js app.js
const SIDES = 6;

/** @param {ModApp} app */
export const start = (app) => {
  app.actions.on('roll', async () => {
    const side = Math.floor(Math.random() * SIDES) + 1;
    const rolls = ((await app.store.get('rolls')) ?? 0) + 1;
    await app.store.set('rolls', rolls);
    await app.notify(app.text('rolled', { side, rolls }));
  });
};
```

```json texts/en.json
{
  "roll": "Roll a die",
  "roll-more": "Shows a number from 1 to 6",
  "rolled": "You rolled {side}. Rolls so far: {rolls}"
}
```

```json texts/de.json
{
  "roll": "Würfeln",
  "roll-more": "Zeigt eine Zahl von 1 bis 6",
  "rolled": "Du hast {side} gewürfelt. Würfe bisher: {rolls}"
}
```
