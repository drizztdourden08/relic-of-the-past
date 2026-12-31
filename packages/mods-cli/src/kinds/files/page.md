<!-- @layer packages @kind doc -->
# Kind: page

A page with a list of notes. `app.js` keeps the notes, the page draws them, and both talk through messages.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "A page for your notes.",
  "level": "boxed",
  "api": "0.1",
  "adds": {
    "pages": [{ "id": "notes", "title": "notes", "as": "page", "script": "notes.js" }]
  },
  "app": "app.js",
  "texts": ["en", "de"]
}
```

```js app.js
/** @param {ModApp} app */
export const start = async (app) => {
  let notes = [];
  const loaded = app.store.get('notes').then((kept) => { notes = kept ?? []; });

  const show = () => app.pages.send('notes', notes);

  app.pages.on('notes', async ({ add, remove }) => {
    await loaded;
    if (add !== undefined) notes = [...notes, add];
    if (remove !== undefined) notes = notes.filter((_, at) => at !== remove);
    await app.store.set('notes', notes);
    await show();
  });

  await loaded;
  await show();
};
```

```js notes.js
/** @param {ModPage} page */
export const draw = (page) => {
  const field = document.createElement('input');
  field.placeholder = page.text('new-note');

  const button = document.createElement('button');
  button.className = 'primary';
  button.textContent = page.text('add');
  button.addEventListener('click', () => {
    const add = field.value.trim();
    if (add === '') return;
    page.send({ add });
    field.value = '';
  });

  const list = document.createElement('ul');
  page.root.append(field, button, list);

  page.on((notes) => {
    list.replaceChildren(...notes.map((note, at) => {
      const row = document.createElement('li');
      const gone = document.createElement('button');
      gone.textContent = page.text('remove');
      gone.addEventListener('click', () => page.send({ remove: at }));
      row.append(note, ' ', gone);
      return row;
    }));
  });
};
```

```json texts/en.json
{
  "notes": "Notes",
  "new-note": "New note",
  "add": "Add",
  "remove": "Remove"
}
```

```json texts/de.json
{
  "notes": "Notizen",
  "new-note": "Neue Notiz",
  "add": "Hinzufügen",
  "remove": "Entfernen"
}
```
