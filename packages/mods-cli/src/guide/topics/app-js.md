<!-- @layer packages @kind doc -->
# app.js

The script in the background: storage, notices, messages.

Name it in the field `app` and export a function `start`:

```js
/** @param {ModApp} app */
export const start = async (app) => {
  const starts = ((await app.store.get('starts')) ?? 0) + 1;
  await app.store.set('starts', starts);
  app.log('Started', starts);
};
```

`start` is called once when the mod starts: when the player turns it on, chooses a profile where it is on, or starts the app. When it throws, the mod is stopped and the Mods Manager shows the message. Later faults are written to the log, and the mod goes on. Call `app.rules.on`, `app.pages.on`, `app.actions.on` and `app.settings.on` before the first `await`, so that no message is lost.

It runs in a worker of its own. `document`, `window`, `alert` and `localStorage` do not exist. `setTimeout`, `setInterval`, `Date`, `Math.random`, `crypto`, `TextEncoder`, `OffscreenCanvas` and WebAssembly do. When the mod stops, the box is thrown away with all its timers, so there is nothing to clean up. Nothing is called at that moment, so store what matters when it changes.

## Calls of app

{{calls app}}

`app.net.fetch` answers with:

```ts
interface NetAnswer {
  url: string;
  status: number;
  ok: boolean;
  headers: Record<string, string>;
  bytes: Uint8Array;
  text(): string;
  json(): any;
}
```

Plain data means what can be sent between boxes: texts, numbers, `true`, `false`, `null`, lists and objects of them, `Uint8Array`. A function, an element of a page or a class of your own cannot be sent.
