<!-- @layer packages @kind doc -->
# Pages and windows

A web page of your own inside the app.

{{fields adds.pages}}

The app adds a section with the name of the mod, and each `"page"` stands in it. Each `"window"` stands in the list of windows, and it can lie beside the running game. `app.pages.open('<id>')` and a command with `opens` open either. A page lies in the menu of the app, over the game. For something to watch while playing take a window.

The script exports a function `draw`:

```js
/** @param {ModPage} page */
export const draw = (page) => {
  const words = document.createElement('p');
  words.textContent = page.text('hello');
  page.root.append(words);
};
```

## Calls of page

{{calls page}}

## What a page can use

- The whole DOM, CSS, `canvas`, WebGL2, Web Audio, the pads of the browser, WebAssembly and timers.
- A `<style>` element that your script adds. There is no separate file for CSS.
- Pictures and sounds as `data:` or `blob:` addresses, made by your script. It cannot read the files of the mod, so write small pictures as SVG text or draw them.
- No `fetch`, no address on the web, no storage of the browser, no `alert`, `prompt` or `confirm`, no form that is sent, no second window.

A page lives only while it is open. `draw` runs anew each time, also when the player changes the language. So keep nothing in it: `app.js` keeps the data, sends the state with `app.pages.send`, and the page draws what comes. The app holds the last value for each page and hands it over right after `draw`.

## The look

The body has the colours and fonts of the app, and `button`, `input`, `select`, `textarea`, `h1`, `h2` and `h3` are dressed already. `<button class="primary">` is the main button of a page. Use these CSS variables, so that the page follows the theme of the player: {{list look}}.

```js
const box = document.createElement('div');
box.style.cssText = 'background: var(--c-sunken); padding: var(--space-md); border-radius: var(--radius-md)';
```
