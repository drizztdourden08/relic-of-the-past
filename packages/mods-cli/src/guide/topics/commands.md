<!-- @layer packages @kind doc -->
# Commands

Entries in the search, the menu and the bar at the top.

{{fields adds.actions}}

A command either opens a page of the mod or runs code:

```json
[
  { "id": "open", "label": "open", "icon": "book", "opens": "notes", "in": ["menu"] },
  { "id": "count", "label": "count", "icon": "plus" }
]
```

```js
/** @param {ModApp} app */
export const start = (app) => {
  let count = 0;
  app.actions.on('count', () => {
    count += 1;
    app.notify(app.text('counted', { count }));
  });
};
```

Every command stands in the search of the app. `in` adds the menu and the bar at the top.
