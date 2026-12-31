<!-- @layer packages @kind doc -->
# Settings

Rows of your own in the settings of the app.

{{fields adds.settings}}

The settings pages: {{list settings-pages}}. `gameplay` fits when no other does.

The rows of a mod stand together on that page, under the name of the mod. The player changes them there, and every profile keeps its own values.

One row of each control:

```json
[
  { "key": "on", "label": "on", "control": { "kind": "switch" }, "initial": true, "page": "gameplay" },
  { "key": "share", "label": "share", "control": { "kind": "range", "min": 0, "max": 100, "step": 10 }, "initial": 50, "page": "audio" },
  {
    "key": "side",
    "label": "side",
    "control": { "kind": "choice", "options": [{ "value": "left", "label": "left" }, { "value": "right", "label": "right" }] },
    "initial": "left",
    "page": "hud"
  }
]
```

A row alone does nothing: a script has to read it. So a mod of the level `"content"` has no use for one. Choose `initial` so that it lies on a step: with `min` 0 and `step` 5 it is 0, 5, 10 and so on.

Read them in `rules.js` as `settings.share`, always the newest value. Read them in `app.js` as `app.settings.get('share')`, and listen with `app.settings.on('share', (value) => { ... })`. A page has no settings: send it what it needs from `app.js`.

When a new version changes a control and the kept value no longer fits, the row begins again with `initial`.
