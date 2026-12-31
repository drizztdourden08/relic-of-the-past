<!-- @layer packages @kind doc -->
# Kind: online

A page that shows the newest releases of a project from a public address. The player reads the host and the reason before the install.

```json mod.json
{
  "format": "rotp-mod",
  "formatVersion": 1,
  "id": "my-mod",
  "name": "My mod",
  "author": "Somebody",
  "version": "1.0.0",
  "license": "MIT",
  "description": "Shows the newest releases of the app.",
  "level": "boxed",
  "api": "0.1",
  "adds": {
    "pages": [{ "id": "releases", "title": "title", "as": "page", "script": "releases.js" }]
  },
  "app": "app.js",
  "access": [{ "kind": "net", "hosts": ["api.github.com"], "why": "To read the list of releases." }],
  "texts": ["en", "de"]
}
```

```js app.js
const ADDRESS = 'https://api.github.com/repos/drizztdourden08/relic-of-the-past/releases?per_page=5';

/** @param {ModApp} app */
export const start = async (app) => {
  try {
    const answer = await app.net.fetch(ADDRESS, { headers: { accept: 'application/json' } });
    if (!answer.ok) throw new Error(`status ${answer.status}`);
    const names = answer.json().map(({ name, tag_name: tag }) => name || tag);
    await app.pages.send('releases', { names });
  } catch (error) {
    app.log('The list did not come.', error.message);
    await app.pages.send('releases', { failed: true });
  }
};
```

```js releases.js
/** @param {ModPage} page */
export const draw = (page) => {
  const words = document.createElement('p');
  words.textContent = page.text('wait');
  const list = document.createElement('ul');
  page.root.append(words, list);

  page.on(({ names = [], failed = false }) => {
    words.textContent = failed ? page.text('failed') : '';
    list.replaceChildren(...names.map((name) => {
      const row = document.createElement('li');
      row.textContent = name;
      return row;
    }));
  });
};
```

```json texts/en.json
{
  "title": "Releases",
  "wait": "The list is on its way.",
  "failed": "The list did not come. Try again later."
}
```

```json texts/de.json
{
  "title": "Versionen",
  "wait": "Die Liste ist unterwegs.",
  "failed": "Die Liste kam nicht an. Versuche es später noch einmal."
}
```
