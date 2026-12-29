<!-- @layer docs @kind doc -->
# Light and shadows

> [!WARNING]
> **In work.** Seventeen areas are finished: Hyrule Castle, Link's house and the areas west and south of it, Kakariko with the maze and the houses
> south of it, the fortune teller, the Lost Woods and their outskirts, the woodcutters, the foot of Death Mountain, the pond beside it, the smithy,
> the woods west of the castle, the Haunted Grove and the terrace below it. Every other area looks as it always did, with the setting on or off.

The setting **Light and shadows** (Graphics, Enhancements) puts light on the picture of the game. The art stays the original: every pixel comes from your
own game, and the light lies over it.

## What you see

- The sun casts long shadows. They start sharp at the foot of a tree or a wall and get softer with the distance.
- A roof has a bright side and a dark side, a tree is round, and corners are darker.
- Link, people, enemies and the other players of a shared game cast a shadow in their own shape and walk through sun and shade. The small oval under them goes.
- Windows glow, lamps light the ground in front of the door, water sparkles.
- The top and the bottom of the picture are slightly blurred. The part where you play stays sharp.

Between two finished areas the light goes on while the picture scrolls. On the way to an area without light it fades.

The light follows the story: rain and night at the start, dawn after the rain, a clear day once you own a pendant, a late afternoon
after the castle tower.

It is off by default and always off with Vanilla Safe. When the computer cannot keep up, the picture lowers its own detail in three steps
and then turns the light off until the next start. Stream pages show the picture without the light.

## The Light Studio

The studio is where an area gets its light. It needs Developer Tools, a running game and a window of 1920 by 1080 or larger. Walk outside
in the game, then open **Data, Light Studio**. The whole area is on one page, with its light, and every change shows at once.

### An object once, found everywhere

An object is a tree, a bush, a post or a house. Take **New object** and drag a box around one of them. The studio remembers its tiles and
finds the same object everywhere in this area and in every other one. A bush that Link cuts loses its shadow, because the studio looks at
the ground as it is now.

The list on the left holds the known objects with their pictures. Under it, **Not set up yet** lists what still stands in the area without
a height: click an entry and it becomes an object.

Every object has one or more parts, and each part has a shape:

| Shape | For |
|---|---|
| Block | A wall in front and a flat top: a rock, a chest |
| House with a roof | A wall in front and a roof that rises behind it |
| Round | A tree crown, a bush, a round stone |
| Thin and upright | A fence, a post, a sign |
| Flat | No height, only what it is made of: a window that glows |

The yellow handle, the slider and the side view all change the height of the front: how many pixels of the picture are wall. The rest is
the top.

- **Tiles** picks which tiles must match for the object to be found. Turn off a tile that differs from place to place, such as the grass
  next to a tree.
- **Outline** paints which pixels belong to the object. What you paint counts, also over the colors of the ground. **Take the outline from the pixels** makes a first one from the ground colors.
- Drag an object from the list onto the area to place one by hand. Copies snap to the tiles; hold Shift to move by single pixels.

### Ground

The ground tool gives tiles a height. **Fill** raises everything up to the next cliff, **Slope** marks a ramp, and the cliffs between two
heights slope by themselves.

### Light

Drag the sun in the circle at the top right: around for its direction, inwards for its height. The panel on the right holds the time of
day, the color of sun and shade, and the air: clouds, rays, dust, glow.

### Keys

| Key | What it does |
|---|---|
| 1 to 6 | Select, New object, Tiles, Outline, Ground, Lamp |
| B | The original picture and back |
| H | The height picture and back |
| G | Grid |
| 0 | The whole area |
| Arrows | Move by one pixel, with Shift by eight |
| + and - | Height of the front, or of the ground brush |
| M | Mirror a placed object |
| Ctrl+D, Delete | Copy, remove |
| Ctrl+Z, Ctrl+Y | Undo, redo |
| Ctrl+S | Save |

The wheel zooms and the right mouse button moves the view.

**Show this area with light in the game** marks an area as finished. Until then the game shows nothing of it, because half an effect would
look like a mistake. Saving writes `apps/desktop/public/data/shadow-casting.json` and works in a development build. Leaving the page with
changes asks first.
