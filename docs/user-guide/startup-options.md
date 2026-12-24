<!-- @layer docs @kind doc -->
<!-- @wiki-title: Launch options -->
# Launch options

Relic of the Past can open straight to a profile, into the game, in fullscreen, or with a save already loaded. This is useful for a Steam entry, a desktop shortcut or a Steam Deck.

Each option is both a command-line flag and a setting. When you pass a flag, it wins over the setting for that launch only.

| Flag | What it does |
|---|---|
| `--start-profile=<name>` | Opens with that profile. The name is matched without caring about case, then the profile id. |
| `--start-game` | Skips the hub and starts the game. |
| `--start-fullscreen` | Opens in fullscreen for this launch. It is not remembered. |
| `--start-state=<1-12, name or auto>` | Loads a save once the game starts. A number from 1 to 12 is a quick save slot, `auto` is the most recent auto-save, and any other text is the name of a manual save. |

Loading a save starts the game, so `--start-state` does not need `--start-game`. If the save is not found, the game starts normally and a message says which save was missing.

## Settings

The same options are under Settings, Game, App, Startup:

| Option | What it does |
|---|---|
| Profile at startup | Last used, or a chosen profile. |
| Start in the game | Skips the hub. |
| Fullscreen on start | Opens in fullscreen. |
| Load at startup | Nothing, a quick save, a save by name, or the last auto-save. |

## Steam

In the game's Steam properties, set the launch options to:

```
--start-profile="Player 1" --start-state=auto
```
