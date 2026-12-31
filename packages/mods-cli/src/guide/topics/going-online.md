<!-- @layer packages @kind doc -->
# Going online

How a mod asks the web.

Only `app.js` can, only with `app.net.fetch`, and only when `access` asks for it:

```json
{ "access": [{ "kind": "net", "hosts": ["api.example.com"], "why": "To read the list of runs." }] }
```

```js
/** @param {ModApp} app */
export const start = async (app) => {
  try {
    const answer = await app.net.fetch('https://api.example.com/runs?limit=5');
    if (answer.ok) app.log('Runs', answer.json().length);
    else app.log('Status', answer.status);
  } catch (error) {
    app.log('Refused or no connection:', error.message);
  }
};
```

- `options` holds `method`, `headers` and `body`, nothing else. Methods: {{list methods}}. `GET` when left out.
- An object as `body` is sent as JSON. Set the header `content-type` yourself.
- These headers belong to the app and are dropped: {{list kept-headers}}. Cookies are never kept or sent.
- The address needs `https`, a host name, no port, no user name. A host in the home network or on the same computer is refused.
- A redirect is followed, up to {{limit net-redirects}}.
- At most {{limit net-at-once}} requests at once, {{limit net-out}} out, {{limit net-back}} back, {{limit net-time}} for one request.
- A refused address, a lost connection or too much time rejects the promise with a message. A status such as 404 or 500 does not: look at `answer.ok`.
- It works in the desktop app. In the version for the web and for phones every request is refused, so always catch the failure.
- Never put a secret into a mod. Everybody can open the file.
