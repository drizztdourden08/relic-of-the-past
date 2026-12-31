<!-- @layer docs @kind doc -->
# HUD Layouts & Glyph Packs

The Extended HUD draws five elements (life, magic, counters, wallet and the button
cluster) wherever the active layout puts them, over a game that knows nothing about
any of it. This page is the contributor's view of that system: the placement model,
how a glyph resolves, where a player's own
layouts and images live, and what it takes to add a sixth element.

For the player-facing description of the same screens, see
[HUD settings](../user-guide/hud.md).

> **Where the code lives.** The model and all its maths are portable and React-free:
> types in `packages/hud/src/types/`, geometry in `packages/hud/src/layouts/`, glyph resolution in
> `packages/input-mapping/src/glyphs/`. The renderer half is `HudLayoutView` (live HUD) and
> `HudLayoutEditor` (the editor), with per-profile storage in `apps/desktop/src/hud/`.

## The layout model

A `HudLayout` is a name, an id, and one `HudPlacement` per element plus a block of
button-cluster options.

```ts
interface HudPlacement {
  id: HudElementId;                    // 'life' | 'magic' | 'consumables' | 'wallet' | 'buttons'
  anchor: HudAnchor;                   // one of nine
  offset: { x: number; y: number };    // SNES px INWARD from the anchor
  scale: number;                       // 0.5..3, quarter steps
  opacity: number;                     // 0.2..1
  visible: boolean;
}
```

**Everything is in SNES pixels, never screen pixels.** `HudLayoutView` measures the
canvas once and multiplies; that is what lets one layout survive a resize, a change of
aspect ratio and 240-line mode without being re-authored.

### Anchors and the inward rule

The nine anchors are the three horizontal bands (`left` / `center` / `right`) crossed
with the three vertical ones (`top` / `mid` / `bottom`), spelled `top-left`,
`top-center` through `bottom-right`, with the middle cell just `center`.

The offset is measured **inward from the anchor**. That is down from a top anchor, up from a
bottom one, right from a left one, left from a right one. Widening the display
therefore moves an element with its own corner instead of stranding it mid-screen,
which is the whole reason the model stores distances instead of coordinates.

A centred axis has no edge to measure from, so it **ignores the offset on that axis**
instead of drifting by it. `center` ignores both.

All of this is `place` in `packages/hud/src/engine/place`. It is pure and
total: no clamping, no rounding, no reads of anything but its three arguments. Pixel
snapping is the renderer's call, not this layer's.

### Natural sizes

`place` needs a size to place, and `naturalSize(id, ctx)` in `packages/hud/src/layouts/element-sizes`
supplies the size an element draws itself at *before* the placement's scale.
Three of the five are constants measured off the real sprites. Two are not:

| Element | Natural size |
|---------|--------------|
| `life` | 80 wide; one 8px heart row per ten containers, no caption |
| `magic` | 80 × 16 at full. The bar's own width IS the value, so the reserve is taken at full and a shorter bar draws nothing behind it |
| `consumables` | 30 × 24, three icon+digits rows in a column |
| `wallet` | 48 × 16 |
| `buttons` | 72 with the face cross alone, 148 once the d-pad is free; height from the pad in hand |

The two variable ones arrive through `NaturalSizeContext` (`hearts`, `cluster`)
instead of from a table, because neither is knowable at authoring time.

**A natural size describes the whole compound, not the sprite the element is
named after.** The extended `HudLife` draws hearts only. The LIFE caption belongs to
the console replica and is opt-in through `showCaption`, but while it
was drawn unconditionally its 9px went unmeasured, and the shipped layout put the
magic bar under the second row of hearts. When you add or retune an element,
measure what the component renders, not what it is named after.

**Offsets in a built-in preset clear the element at its LARGEST**, because the
offsets are fixed and the state that sizes an element is not. The default's vitals
are an **L**, not a column: a full twenty-container life block at 6..22 with the
magic bar under it at 28..44, and the counts column beside the hearts at x 94. They
went sideways because stacked three deep they reached y 74, eighteen pixels past
the pause panels' origin at y 56, in a column with eight pixels of slack. A save
with three hearts leaves the second heart row's space empty instead of having the
whole block shuffle as containers are collected.

A layout becomes rectangles once per frame: filter to `visible`, ask for the natural
size, then `place`.

## The parts every layout shares

A layout is data, so a part below is an element or a field in the JSON, and the editor has the
same fields. `packages/hud/data/presets/` holds a ready-made example of most of them.

### Buttons of the controller in use

The `controls` element draws one button per slot, placed the way the controller in use has
them. One file per controller family in `packages/hud/data/controllers/` says how. From top to
bottom the order is:

1. `top`, the bumpers and triggers in one row, as on a controller seen from the front: those of the left
   hand at the left end, those of the right hand at the right end. Without one that holds something
   the row takes no room.
2. `face`, the face buttons.
3. `dpad`, the D-pad. With `arrange: "pad"` it stands to the left of the face buttons.
4. `more`, the sticks, the paddles and the rest.

A keyboard has six rows, from the function keys down to the space bar. `keys` in `keyboard.json` lists each
row from left to right by the physical key. Only the keys in use are drawn, close together in the order they
have on the keyboard, and a row without one is not there. The picture shows the player's own letter.

The layout gives the look of one button in `button`, a node of its own. Inside it these
numbers describe the button being drawn: `slot`, `filled`, `action`, `amount`, `has_amount`,
`side`, `pressed`, `size`, `index`, `count`, `dpad`, and `x` and `y`, which say on which side of its group
the button stands (-1, 0 or 1). `cross` is 1 when the buttons of the group stand around an empty middle,
which leaves room there for the letters. `pressed` works in a menu. `keys` is 1 on a keyboard, where the
arrow keys are keys like the others and no D-pad. `fill` says how much of its square the button picture
fills: 0.75 for most, another number where the controller file says so, and below 0.75 the picture is larger than its place.

`dpadUnder` of a controller file names the face button whose middle line the D-pad stands on. Without it
the D-pad stands under the middle of the face buttons. `reach` says how far to the left the group begins, in the units
of the places in `face`: the width of the top row follows it. `drop` lays a button of the top row lower, as a share of
`box`. The GameCube uses all three: its D-pad is under A, L stands far to the left, and Z sits in front of R.

| Field | What it does |
|-------|--------------|
| `box`, `step`, `gap`, `rowGap` | the size of one button and the distances |
| `rowStep`, `dpadStep` | the distance between keyboard rows, and the distance in the D-pad. Without them `step` counts |
| `roomy` | takes the places in `roomy` of the controller file, for a layout that lays its items beside the buttons |
| `roomWidth`, `roomHeight` | the room for all buttons together. When they need more, all are drawn smaller |
| `arrange` | `stack` puts the D-pad under the face buttons, `pad` puts it to their left |
| `hide` | which empty buttons disappear: `none`, `more` (the extra ones) or `all` |
| `only` | draws only some of the groups |
| `faceGround`, `dpadGround` | something to draw behind a group |

The same element is the play screen's button block and a menu's button map.

The play block has a `scale` for its size as a whole. `button_size` is the setting Button Size in percent, so
`0.68 * button_size / 100` keeps every distance as it is.

`holding` is 1 while Link holds something over his head. The built-in layouts use it to change the
word on the action button from Lift to Throw.

### Items on the buttons

A `glyph` draws the button picture of the controller in use, or of the player's own pack, exactly as the
file is. Majora and Modern draw it large and lay the item on it, a little outward, so that the letter in the
middle still reads. The item has a dark edge, and item and button each have a soft shadow in `style`, so both
show on any ground. A `size` of `16 / fill` makes every button 16 wide, whatever the empty rim of its picture.

An item reaches over the edge of its button, so the distances count the button together with its item, a count
of two digits and the longest action word. `step` and `rowStep` can be formulas with `keys`, because a
keyboard needs other distances than a pad.

### The D-pad

`{"type": "glyph", "position": "DPAD", "live": true}` draws the whole D-pad of the controller in use, from
its glyph pack: white at rest, and each held direction in the pack's own red. Majora puts it in
`dpadGround`, smaller than the group, so the items stand at the ends of the arms and the cross shows between
them. A keyboard draws nothing there.

A pack names the picture at rest in `dpad`. The four `DPAD_*` pictures show one direction pressed. The app joins
the D-pad from both, one quarter per arm, so two directions can be red together. A player's pack
with the four pictures and no `dpad` works too: an arm at rest comes from the picture of the opposite
direction. `dpad_held` holds the pressed directions as a number: 1 up, 2 down, 4 left, 8 right.

### Maps

A `map` draws the ground Link can walk on, from the map data in `packages/game-data`. With
`"view": "around"` it is the minimap: Link in the middle, the land moves under him, and `reach` says how many
cells of 8 pixels fit from side to side. With `"view": "floor"` it is a floor of the dungeon for a menu page.
The colors are fields: `high`, `mid`, `low` and `step` for the ground, `unseen` for rooms known from the
dungeon map only, `grid`, `door`, `key`, `bigKey` and `slat` for what is drawn into it, `mark`, `glow` and
`hero` for the signs and Link. The app gives the element only what the game has shown already, so a layout
cannot give a secret away.

The settings of the minimap reach a layout as `minimap` (0 off, 1 asked for, 2 the HUD decides),
`minimap_corner`, `minimap_shape`, `minimap_size`, `minimap_reach`, `minimap_strength` and `minimap_name`.
`{place_name}` is the place Link is in. The insets of the notices can be formulas, so Majora moves its notices
up while the minimap stands in their corner.

On a menu page the lists `map-rooms` and `map-floors` hold the rooms of the shown floor and the floors. A room
knows its place in cells (`map_left`, `map_top`, `map_wide`, `map_tall`), so a layout lays a focusable box over
each room, and the cursor, the mouse and a finger work as everywhere else. `step-floor`, `show-floor` and
`step-zoom` turn the page. `mapPresses` of the menu says what the map button does in a dungeon; without it the
game's own map opens. `map-sign` draws one sign alone, for a list beside the map.

The page moves by hand too: the second stick, the keys I J K L, a drag of the mouse and one or two fingers. The
presses `look-up`, `look-down`, `look-left` and `look-right` name those controls, so a layout can show them in its row of
hints. `second_stick` is 1 on a controller with a second stick, 2 on a keyboard and 0 without one.

### The clock of the day

A `clock` shows the time of the lights. `look` is `sky` (a small window where the sun and the moon cross the sky), `disc`
(a plate with sun and moon that turns under a mark) or `dial` (a thin ring with a dot at the present hour). Its colors are fields:
`day`, `dusk`, `haze` (the upper sky at dawn and dusk), `night`, `sun`, `moon` and `line`. The frame and the plate behind it
are the box style of the node. `day_clock` is 1 while there is a time of day and 0 while the lights are off or Vanilla Safe
is on. `day_hour` is the hour from 0 to 23. The five layouts keep their clock in the part `day-clock`, beside the minimap.

### Hearts and bars from drawings

A `shape` with `"look": "picture"` fills a drawing. `pictures.full` is the full one and `pictures.empty`
lies under it. `from` and `to` say where the fill starts and ends when the drawing has a margin. The heart
setting (smooth or original) works on it as on a drawn heart. A frame that follows the mail is a `switch` on
`armor` over the heart.

A magic bar as wide as ten hearts needs no width of its own. The box of the hearts has the width of ten,
the box around both has none, and the bar takes `"w": "fill"`.

### One button with two jobs

A shoulder button often turns the page and holds an item too. A press with `"yields": true` gives
way: when the same button is an item button and the thing under the cursor has a `slot-any` press
that works right now, that press runs in its place. `takes_button` is 1 in that moment, so a layout
can show another button for the page. None of the five layouts uses it. `by_touch` is 1 while the game is played with the buttons on the screen.

With a thing in the hand, an item button puts it on that button, also when the same button confirms.
A press with `"keeps": true` keeps its job then. Relic uses it on `confirm`: on another place it swaps the
two, and on the place the thing came from the button takes the thing.

### Why something is missing

`{focus.missing}` says why the thing under the cursor is not there: not found yet, or kept by the
smiths while they work on the sword. `{sort.tools}` is the name of the order of one list, wherever
the cursor is.

### Touch controls

With touch controls the buttons are on the screen, so a play screen draws no second set. The layout
and its menu use the whole screen, also where the picture leaves room around it. A layout needs
nothing for this:

- Of each slot that holds something only the item, its count and the action word are drawn, on its touch
  button. No button picture of the layout is drawn: the touch button is the button.
- Every other direct child of `screen` keeps its side, grows until its text can be read, and
  moves aside for the touch buttons and the cutout of the phone. One from a lower corner goes to
  the top, because the thumbs are at the bottom.
- Nothing leaves the screen: a block grows no wider than the screen and one that spans the middle of the lower edge
  stands above the touch buttons there.
- A menu keeps its places. A tap moves the cursor, a second tap does what `confirm` does. An item
  can be dragged to a button, and every hint and every page tab can be tapped.

`onScreen` in `packages/hud/data/controllers/touch.json` holds the size a layout grows to and the
room beside a touch button.

### Mouse in a menu

The mouse uses the same targets as a finger, so a layout needs nothing for it. A click selects, a
second click on the same thing does what `confirm` does, and an item can be dragged to a button of
the map. Page tabs, group pictures, hints and every `glyph` with a `press` can be clicked. The
right button and Esc go back.

The cursor follows the mouse only while the mouse moves. After a click it returns to the thing that
was clicked when the mouse leaves the items, so the hints below are about that thing. In a list that
goes round only a click moves the cursor.

A glyph can show one button and send another press on a click. Majora's page arrow draws `left`, and
its `"tap": "shoulder-left"` turns the page.

### The narrowest picture

An app-drawn HUD shows from 16:10 on, which is 384 by 240 SNES pixels. A narrower picture gets the
Original HUD until it is wide again. The preview of the editor has a 16:10 shape to check a layout.

### The file select

`files` is a second menu document of a layout: the three files, copy, erase, the name entry and the question where
to start. It has a `shell`, `pages` and `enter` and `exit` like `menu`. The page ids are fixed: `files`, `copy-from`,
`copy-to`, `copy-question`, `erase-from`, `erase-question`, `name`, `keyboard` and `start-from`.

The game's own file select runs underneath and stays the only truth. It holds the cursor, the letters and the
files, and the app never writes into a save. So a page does not move a cursor of its own:

- `"start": "here == 1"` puts the cursor on the entry the game points at, `"start": "cursor_line == 3"` on a line.
- `{"do": "file-line", "line": 3}` moves the game's cursor to that line and presses its button. Lines count from 0 the
  way the game counts them. `{"do": "letter"}` does the same with a letter of the name entry.

`name` is the letter grid of the game, `keyboard` the name entry of the app's own keyboard. The setting Name keyboard picks
one, and a layout without the page `keyboard` keeps `name`. On `keyboard` the list `letters` holds the keys, with `letter_kind`
telling what a key does and `letter_page` which side is up. The page moves its own cursor there, and one action does it all:

- `{"do": "name-key"}` presses the key under the cursor. `{"do": "name-key", "key": "erase"}` does what that key does, so a
  button of the pad can do it too: `shift`, `numbers`, `erase`, `space`, `left`, `right`, `end` and `back`.
- The game writes the name. It takes a letter only when its own grid holds it, so every name fits into a save.
- With the Japanese letter grid the keys are kana: `letter_page` is 4 for hiragana, 5 for katakana and 6 for the Latin
  letters. `shift` switches between the first two, `numbers` goes to the third. Three more keys change the letter before
  the cursor: `voiced`, `half-voiced` and `small`. The first two have the `letter_kind` 9.
- A real keyboard writes kana from Latin letters, as in `kya` or `kitte`. Shift alone switches the kana, Tab goes to the
  Latin letters.

The list `save-files` holds the files, `letters` the visible page of the letter grid of the language, `name-boxes` the name
so far and `start-places` the places to start from. A part with `"follows": "cursor"` is the fairy. `view_wide` is the
width of the picture, so a layout can put the hearts under the name on an upright phone.

`art/game/scales`, `art/game/title-plate` and `art/game/frame` are pieces of the original screen. The app cuts them out of the
running game (`apps/desktop/src/file-select/ground-pieces.ts`) and shows plain drawings of our own where no game runs.

A finger picks a line with the first tap and presses it with the second. A letter or a key it writes at once. The on-screen
buttons let a tap through that hits a line, also where a button lies over it. A picture narrower than 200 is drawn smaller, so the lines fit.

The setting File select chooses the look. Enhanced lives in the file of Compact. A layout without `files` shows the one it
is based on. The core side is `core/game-hooks/file_select_host.c`.

### Rupee

The `rupee` element is a rupee whose colour follows the size of the wallet. It is green
unless the wallet grows by upgrades. Then `packages/hud/data/rupees.json` picks the picture by
the most the wallet holds. A layout can bring its own `rules`.

### Texts in two lines

A text without `wrap` shrinks until it fits its box, which makes a long name in some languages
hard to read. With `"wrap": true, "lines": 2` it first takes a second line at its full size. It
shrinks only when it needs more lines, or when one word is wider than the box. A text that
fits one line at 85 % of its size stays on one line. In a grid cell the height follows the
lines, so `alignSelf: "center"` keeps one line and two lines on the same middle.

### Shadows, drawings and textures

`style.shadow` follows the outline of a picture, a letter or a button, and the box when the
node draws one. `style.picture` stretches a drawing between corners that keep their size;
`cut` trims the background and the texture to that drawing. `style.texture` repeats a drawing
over the box, with a size, an opacity and a way to mix.

Drawings that ship with the app are files in `apps/desktop/public/hud-art/<layout>/`, listed
with their size and corner widths in `packages/hud/data/art.json`. A layout names one as
`art/<layout>/<name>`, in a picture field too. Only drawings made for this project go there.

- A smooth drawing is an SVG file.
- Pixel art is a PNG file with a palette and `"ext": "png"` in the list. Save it four times as large as it was drawn,
  every pixel a block of 4 by 4, and list the size it was drawn in. The app scales it down smoothly. That
  gives exact pixels at whole sizes and even ones between them. The hearts of Majora are 32 dots wide on
  a 1080 line screen for this reason.

### Panels, versions and pages without a tab

`menu.panels` holds panels that open over the menu. The actions `open-panel`, `toggle-panel`,
`close-panel` and `step-panel` work them, and several can be open while one has the cursor.
A panel with `at` opens beside the part under the cursor, on the other side when there is no
room. With `outside`, the id of a box, it lines up with the cursor but stays clear of that box: the
list of swords in Compact stands on top of the dock. One with `focus: false` only shows something, and
`when` opens it by itself. Its texts are about the thing under the cursor, also while the cursor is in
another panel. `enter` and `exit` say how it moves: `from` is the side of the screen, `distance` how far.

A container inside the menu can have its own `transition` with `enter` and `exit`. It moves when the
menu opens and closes, so one part can come from the bottom while another comes from the top. It also
moves when a `switch` brings it or takes it away: Compact's two docks slide past each other.
The `when` of a `transition` can read `delta`, how far a thing moved. A row that goes round uses it to
glide by one place and to jump when an entry changes sides.

The action `save` writes the file and leaves the menu open. With `"close": true` the game goes on.

The list `versions` holds the versions of the thing the panel was opened on: the swords, the
two boomerangs, the shovel and the flute (`packages/hud/data/versions.json`). The action `choose` wears or
picks one and closes the panel. An entry's `versions` says how many the player has.

A page with `tab: false` stays out of the row of tabs. The action `page` opens it.

### A cursor that glides

`"follows": "cursor"` puts a part over the thing under the cursor. Its middle stands on the middle of
that thing, at any place in the menu, and it goes away when nothing is under the cursor. With a
`transition` of `position` it glides from one thing to the next. Its texts come from `focus.name`,
`focus_amount` and the others. Relic draws its card of parchment this way: the card is drawn once, on
top of the whole grid.

### Tabs before and after

`page_index` is the place of the open tab, from 0, `page_count` how many there are, and `page_step` is
1 or -1, the way the last page change went. A list of `pages` with
`"where": "index == (page_index + 1) % page_count"` draws only the next tab. The `distance` of an
`enter` may be a formula: `20 * page_step` lets a title come from the side the player went to.

A list of `pages` with `only` and `"where": "active == 1"` draws something on some pages of a level and
not on others, in the shell. A `where` cannot read the thing under the cursor. Put such a condition in
`visible` of the child.

### Turning Link

The action `turn` counts quarter turns in `turned`, 0 to 3. A `hero` with
`"turn": {"from": "data", "expr": "turned"}` shows Link from that side. He looks at the player again
each time the menu opens.

### Link with his gear

The poses `guard`, `charge` and `bow` of a `hero` show Link with the sword, the shield, the tunic and the bow he
has now. The game draws them itself (`core/game-hooks/hero_pose.c`). A pose with a sword or a bow he has not
got is left out. In the layout editor, where no game runs, a plain pose stands in for them.

A `link` with `hero` and `piece` ends on that piece of him and moves with it. `piece` is `sword`, `shield`,
`mail`, `gloves` or `bow`. While the piece is not to be seen, the line fades to the strength in `faint`, and with 0
it is gone. `to` is where it ends in the editor:

```json
{ "type": "link", "from": "gear-end#sword", "to": "gear-point-sword", "hero": "gear-link", "piece": "sword", "faint": 0, "dot": 2.2, "color": "$line", "width": 0.4 }
```

### The map button

`{ "on": "map", "act": { "do": "show-map" } }` runs the `mapPresses` of the menu, so the button that opens the map
in play opens it from every page too. `page_is_map` is 1 on that page. The press `stick-right` is the right stick
pushed in, for what else a page needs, such as the order of a list. A controller without such a stick, the
GameCube and the SNES among them, has it on the map button held down, and the row of hints says so.

### Title letters

The font `title` is the decorated serif of `packages/design/game-text/font/title/`. Its README says how
to put a font file in place of the serif of the system. Japanese has a Mincho face behind it. A text can be
`slant`ed, and `letterCase` knows `small-caps`.

### Choices of the player

`menu.choices` holds what the player changes with a button while the menu is open. Each choice has an
`id` and its `values`, a list of whole numbers:

```json
"choices": [{ "id": "rows", "values": [2, 1] }]
```

The first value counts until the player changes it. The action `step-choice` takes the next one, and
after the last value it starts over:

```json
{ "on": "trigger-left", "when": "choice_rows == 2", "act": { "do": "step-choice", "choice": "rows" }, "hint": "..." }
```

- Every formula of the menu, its pages and its panels reads the value as `choice_` and the id. A `-` in
  the id becomes `_`. The quick menu and the play screen cannot read it.
- A part reads it through an input. An input of the kind `expression` takes `"choice_rows"`, one of
  the kind `value` takes `{"from": "data", "expr": "choice_rows"}`.
- Two presses on one button, each with its own `when`, give a hint that names what the button brings.
- On a controller every shoulder button and trigger can be an item button too, and then a press of the
  layout wins over putting an item there. `trigger_left_free` and `trigger_right_free` are 1 while that
  trigger is there and is no item button. With it in the `when`, the press takes nothing away and its hint
  hides too. Most controllers have an item on each trigger, so offer such a choice in a panel as well.
  Compact does, below Save and quit.
- When the choice puts another list on screen, the cursor stays on the same entry of the same list.
- The value is kept in the profile beside the order of the lists (`hudMenuOrder`), by its id. A copy of
  a layout therefore starts with the same choice. A kept value that is not in `values` is ignored.

### Lists that go round

A container with `scroll: "round-x"` or `"round-y"` keeps the entry under the cursor in the
middle, and the first entry follows the last. A state such as
`{"if": "focused", "scale": 1.6}` makes that entry larger.

Compact has its dock in two forms. The element `dock-rows` on its page `items` takes `rows`: 2 for two
rows that show everything, 1 for one row that goes round with the chosen item large in the middle. It
reads the choice `rows`, so the player changes it with a free left trigger or in the panel of Save and quit. Write `"2"` or `"1"` there to fix it.

## Glyph packs

A pack maps SDL's **positional** control names to artwork. Keying by position rather
than by a printed letter is what lets one pack serve every device family without
claiming a control exists.

```ts
interface GlyphPack {
  id: string; name: string; builtIn: boolean;
  glyphs: Partial<Record<SdlButtonName | SdlAxisName, GlyphSource>>;
  dpad?: GlyphSource;
  fallbackPack?: string;
}
```

### The resolution chain

`resolveGlyph(packId, position, deviceFamily, packs)` is a chain of responsibility;
the first answer wins:

1. the chosen pack,
2. the pack that pack names as its own `fallbackPack`, followed as far as it goes
   (cycle-safe, so a pack already visited is never asked twice),
3. the **device family's** pack,
4. the generic pack, which covers every position.

`null` out the far end is not an error: it means the position has no artwork anywhere
and the caller should fall back to the control's own label.

**`glyphPack: 'auto'`**, the shipped default, drops step 1 and leaves the
device family to answer. A player who never opens the glyph setting sees their own
pad. Choosing a pack explicitly is therefore an *override* of the device, not a
replacement for it, which is what makes a custom pack containing four face buttons
still draw correct shoulders and triggers.

The family comes from `deviceFamilyOf(slots)` (`apps/desktop/src/views/HudLayoutView/behavior/device-family.ts`),
which reads it back off the icon key the device layer already stamped on each slot
(`xbox-a`, `ps-cross`) instead of making an IPC round trip from a per-frame render
path. A keyboard reports no SDL position at all, so it is the one case decided by the
binding.

Built-in packs: `switch`, `xbox`, `playstation`, `gc`, `snes`, `generic`, `keyboard`, `arrows`.
`arrows` holds only the four directions of the D-pad. A layout names it on one glyph (`{"type": "glyph", "slot": 5,
"pack": "arrows"}`), and any other button in that slot keeps its usual picture.
None of them re-state which glyph a position gets. They are built from the family
tables in `packages/input-mapping/src/family/`, so a family gaining a position shows up for free and
cannot drift.

### Custom packs

A custom pack is an **override, never a replacement**: it holds only the positions the
player imported and names a built-in as its `fallbackPack`. That makes
importing one button a one-minute job instead of a twenty-glyph commitment.

Images are stored the way user sprites are, as raw bytes in the platform file store
with a JSON manifest beside them, and handed to the renderer as object URLs. There is
no protocol handler for this folder the way there is for extracted sprites, so bytes
are read once and cached; `customGlyphUrl(fileKey)` is the synchronous lookup a render
pass needs, and `primeGlyphUrls(packs)` is what fills the cache first. Pass the raw
URL straight to `<img>`, because running a `blob:` URL through `publicAsset` mangles it.

## Where a player's own data lives

Everything is per profile, and every path goes through the platform file store, the
same route every other per-profile blob takes.

| What | Path |
|------|------|
| Custom layouts | `profiles/<profileId>/hud-documents.json` |
| Custom pack manifest | `profiles/<profileId>/hud-glyph-packs.json` |
| Imported glyph images | `profiles/<profileId>/hud-glyphs/<packId>__<POSITION>.<ext>` |
| Imported HUDs, shared by every profile | `hud-packs/<id>/` |
| Which layout is active | `hudLayoutId` in the profile's settings |

The profile is resolved by `activeProfileId()`. It is **told** first: the settings
screen calls `setHudProfileId(id)` while it is mounted, because it is the one place
holding the profile object under edit, and clears it on the way
out. Failing that it infers, in order, the running game's profile, the profile a
`--profile` launch pinned, then the app state's last-selected one, because the
editor is deliberately usable with no game running.

**Built-in layouts are code and are never stored.** The preset registry is the only
place they exist, so a preset that is later retuned reaches every profile that chose
it. What *is* stored is a fork: a whole `HudLayout` with its own id, `builtIn: false`,
and `basedOn` naming the preset it started from. A custom layout is therefore
self-contained, so it never breaks when its origin changes, while still remembering
where it came from, which is what the editor's "start from" list needs.

Read a stored id back with `resolveStoredLayout(id)`, never `layoutById`, because the latter
knows built-ins only, so a custom id silently falls back to the default. An unknown id
answers the shipped default instead of nothing, because a stale id in a settings file
is a far likelier cause than a real request for no interface at all.

## HUD packs

A HUD pack is a `.rhud` file: a zip with `hud.json`, `layout.json`, an optional `LICENSE.txt` and
the button pictures under `glyphs/`. The format lives in `packages/hub-contracts/src/hud-pack/`, the
reader, the writer and the store in `packages/packs/src/hud-pack/`.

- `writeHudPack(contentOfSource({ meta, layout, glyphSets }))` builds the file. A sprite from the ROM is listed by name in `gameSprites` and never packed.
- `readHudPack(bytes)` treats the file as untrusted. It checks the size, the file names, the format
  version, the picture signatures and the layout. A picture that the manifest does not name is refused as
  damaged. The patterns in `refs/unsafe-text.constants.ts` refuse
  markup and addresses in the layout, the name and the author. A description may hold an `https` address.
  The formulas under `expr` and `when` skip the markup check, because they compare with `<`. Every refusal
  is a `HudPackError` with a code; `apps/desktop/src/hud/hud-pack-actions/` turns the code into a sentence.
- `importHudPack(files, bytes)` stores it under `hud-packs/<id>/`. A taken id gets a number behind it.
  The layout answers to `hud-pack-<id>`, so it never meets the id of a player's own layout.
- An imported layout is read only, like a built-in one. **Make a copy** forks it into the profile and
  copies its button pictures into a custom glyph pack.
- `apps/desktop/src/hud/hud-copy/` holds the copy rule. `copyRefusal` reads the licence, the same check
  the Hookshop does. The copy names its source in `credit`, and an export writes that as `basedOn` in
  `hud.json`. A Hookshop duplicate writes `basedOn` too. When the source has a `basedOn` of its own, the
  copy takes that one, so the credit stays with the first author. `creditText` turns it into a sentence.
- `exportHud` refuses a layout that belongs to an imported pack. A licence that allows no copy gives the
  reason of `copyRefusal`. It then runs `checkShippable` and refuses with a `HudNotShippableError` that
  carries the problems the checklist shows. An import skips that check, so an older pack still opens.
- A pack file opened from the computer that fails goes through `electron/documents/failed-documents.ts`.
  The main window takes the failure and shows it in a toast. `.msul` is read in the renderer and shows
  the same toast. `packFileProblemOf` in `@rotp/packs` turns the errors of the readers into reasons. It
  matches the texts of the `.rnames` and `.msul` readers, so a changed text there needs a changed pattern.
- Deleting a pack points each control profile that used it back at Majora.

## Adding a new HUD element

The two exhaustive `switch`es make the compiler most of your checklist: add the id
first and `tsc` will point at every site that has to answer for it.

1. Add the id to `HudElementId` in the HUD layout types (`packages/hud/src/types/`).
2. Give it a natural size constant and a `case` in `naturalSize`
   (`packages/hud/src/layouts/element-sizes/`). If the size depends on live state, add a
   field to `NaturalSizeContext` instead of reading a store from this layer.
3. Add a `hudPlacement(...)` line to `DEFAULT_HUD_LAYOUT.placements`. The other presets
   map over the default's placements, so they pick the element up for free.
4. **Build the element itself** as a HUD compound under
   `apps/desktop/src/compounds/`. Keep it bare and presentational, taking a
   `scale` and its data as props. See [Design System](design-system.md) for the tiers.
5. Add the `case` that renders it to `HudLayoutView.elementFor`.
6. In `HudLayoutEditor.constants.ts`, add the id to `ELEMENT_ORDER` and a label to
   `ELEMENT_LABELS`, then a `case` in `StageElement` so the editor previews it.
7. Give it plausible sample data in `apps/desktop/src/hud-layout-editing/sample-state/`, so
   the editor still previews with no game running.

Existing saved layouts will not contain a placement for the new id. That is fine
because `useResolvedPlacements` iterates the layout's own placements, so an older layout
does not draw it. Do not migrate stored files for this.

## Built-in presets diverge from the plan on purpose

The published plan proposed three **per-family** presets (`switch-pro-2`,
`snes-classic`, `minimal`), a `HudLayout.forGamepadTypes` field, and a pad being
plugged in picking its own preset. The shipped presets are `default`, `relic`, `modern`,
`modern-stream` and `compact`, all family-agnostic, and `HudLayout` has no `forGamepadTypes`.
`modern-stream` is the large version of `modern`: the lists show one entry, Modern, and the switch
Large and clear beside it picks the file (`packages/hud/src/layouts/large-layouts`). The choice is the
layout id itself, so there is no setting to store. A change to `modern.json` goes into both files. That
was a decision, not an oversight:

- **Glyph packs already follow the device family.** With `glyphPack: 'auto'`, the pad
  in hand already changes what the cluster *draws*. A per-family *layout* would only
  change where things sit, and where things sit is a taste preference, not a fact
  about the hardware.
- **The button part already places itself per controller.** The `controls` element reads the
  arrangement of the controller in use, so no layout needs a version per family.
- **Auto-switching on a pad drop would move the player's HUD without being asked**,
  and would fight a layout they had deliberately chosen.
- Life and magic sit top left and the buttons top right in every shipped preset. The presets
  differ in look and in how their menus work.

Re-adding a per-family layout later is purely additive. It takes a `forGamepadTypes` field
and a lookup at the point `hudLayoutId` is resolved. Nothing in the current model
blocks it.

## Known gaps

- **No delete affordance for custom layouts.** The editor can create, fork, rename and
  save; it cannot remove. The storage-side `deleteCustomLayout` was removed instead of
  left as unreferenced code. Add both halves together if the editor grows the button.
- **A GameCube pad reports family `nintendo`**, so `'auto'` gives it Switch glyphs. The
  `gc` pack is reachable only by naming it explicitly.
- The plan page sketches a fourth cluster shape, "Arc". The code ships two; the page
  is ahead of the implementation there.

## Checklist

- [ ] New sizes and offsets are in SNES pixels, and offsets are measured inward.
- [ ] Nothing added to `packages/hud/src/layouts/` reads a store, a DOM node or React.
- [ ] The cluster is 72 wide with the face cross alone, 148 with the d-pad free, and no wider for any pad you can find.
- [ ] Glyphs are keyed by SDL position, never by a printed letter.
- [ ] A custom-pack change still resolves through the fallback chain, not around it.
- [ ] `pnpm run ci` green, and `tests/COVERAGE.md` updated if you added a kept test.
