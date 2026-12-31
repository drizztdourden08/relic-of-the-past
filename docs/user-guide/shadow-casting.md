<!-- @layer docs @kind doc -->
# Light and shadows

> [!NOTE]
> The whole Light World is finished, with the grove of the sword, the place under the bridge and the river of the Zoras. The Dark World outside
> looks as it always did. Rooms have a first version, see **In rooms** below.

The setting **Light and shadows** (Graphics, Enhancements) puts light on the picture of the game. The art stays the original: every pixel comes from your
own game, and the light lies over it.

## What you see

- Every thing has a height, and its shadow follows from it. At noon a bush has a shadow of a few pixels and a tree a long one. Near sunrise
  and sunset all of them stretch.
- A flame is low and close, so the same bush can throw a long shadow beside a torch.
- With two flames near him Link has two paler shadows, one for each.
- A roof has a bright side and a dark side, a tree is round, and corners are darker.
- Link, people, enemies and the other players of a shared game cast a shadow in their own shape and walk through sun and shade. The small oval under them goes.
- The shadows drawn into the original pictures go too: under trees and fences, beside houses, on the ground behind a cliff. With the light off they are back.
- Whatever stands or crawls on the ground has a dark line right at its feet, so nobody seems to float. Whatever is in the air has none; it comes back at the landing.
- Rocks, bushes, jars and signs stand on their lowest pixel, and their shadow starts there.
- At night the light comes through the gaps of a window, not from its frame, and lies on the ground in front of the house. Water lies flat and casts nothing.
- Ground has levels: a cliff throws its shadow on the ground below it, and light from below does not climb up.
- A tree has two shadows: a small dark one at each root and a soft pale one from the crown.
- Link gives light when he carries a light for dark rooms, such as the Lamp: more ahead of him than behind, and it swings after him when he turns.
- At night soldiers and everybody else who walks upright carry a lamp in their own colour, the skeletons a pale one, the Moblins an ember one. By day it is out.
- Magic creatures, such as the Wizzrobe and the ghosts, shine by themselves, brighter while they cast.
- At the end of an area the ground goes on beside it in the same light, softer and a little darker with distance, so no edge shows on a wide screen. People stay sharp up to the border.
- The top and the bottom of the picture are slightly blurred. The part where you play stays sharp.

Between two finished areas the light goes on while the picture scrolls. On the way to an area without light it fades.

### Time of day

| Setting | What happens |
|---|---|
| Moves | The sun crosses the sky, then the moon. **Length of a day** says how many minutes of play a day and a night take. |
| Follows the story | Dawn after the rain, a clear day once you own a pendant, a late afternoon after the castle tower. |
| Fixed | The light stays at the **Hour** you pick. |

The time stands still in menus and texts. The save file keeps it, so a new file begins at eight in the morning and a loaded one goes on where it stood. It changes nothing in the rules of the game. The rainy night at the
start keeps its own light in all three.

In the mist of the Lost Woods the light holds back, so that enemies stay easy to see.

It is off by default and always off with Vanilla Safe. When the computer cannot keep up, the picture lowers its own detail in three steps
and then turns the light off. After a calm while it tries again. Stream pages show the picture without the light.

### In rooms

- Burning torches, braziers and wall lamps throw warm light. Walls stop it.
- Link lights a torch or it burns down: the light comes and goes with it.
- People and enemies near a flame cast a shadow away from it.
- Soldiers, skeletons and all others who walk upright have their lamp lit at any hour. In a room the game keeps dark a soldier lights it once he has seen Link, and the others only show as far as the game shows them.
- In a dark room Link's flame takes the place of the cone. It reaches about as far, with a soft edge, and everything beyond stays black. With
  the light off the cone is back.
- The light never points out something the game hides, such as a hidden floor.
- Windows light a room by the sun of the outside. Only a window on the sunny side throws its form on the floor: the right wall in the morning, the back wall around noon, the left wall in the evening, the front wall never. Every other window gives soft light. The moon does the same at night, fainter, and rain leaves only soft light.
- The light of a window grows weaker the further it lies from the window, and its far end is a little softer.
- A door that leads outdoors lets the light of the hour in: daylight, the red of the evening, moonlight, less in rain. It falls on whoever stands there. A door between two rooms gives none.
- Panes shine in the colour of the hour, and coloured glass throws its own colours. Tables, pots and pillars stand in the way of a beam.
- Light the game painted on the floor in front of windows is taken away, so there is only one light.
- Dungeons, caves and a few houses get lamps on their walls, drawn with the game's own lamp and its moving flame. They are only part of the light: walls, chests and secrets of the game stay where they are, and with the light off no lamp hangs there. A room the game keeps dark gets none.
- A fireplace lights the room in front of it at night.
- No light goes past the walls of a room. With **Hide Space Beyond Walls** on, that space is black in dungeons as well.
- The game's small black oval is gone in rooms too. Whatever flies has a soft shadow apart from it, lower and softer the higher it is, and whatever crawls touches its shadow. Rings, chain links, balls and necks each have their own.
- Whoever walks under a walkway leaves no shadow on top of it.
- Tables, stools, chests and pots have one soft shadow that falls to the side, like Link's.
- A pot casts the shadow of its own round shape. The stone plate under it is nearly flat and has only a thin dark edge, which stays when Link lifts the pot.
- Statues, urns and the narrow busts of the dungeons cast the shadow of their drawn outline in the same way, on a nearly flat plate.
- The middle of a room gets light thrown back from floor and walls, the corners stay darker, and everybody has a shadow.
- How bright a kind of place is by day and at night stands under `rooms` in the light data file. A single room can have its own numbers there.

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

**Air below** is for a part that hangs over the ground, such as a tree crown, the beam of a gate or the board of a sign. Light passes under
it. Give the trunk or the posts a part of their own.

- **Tiles** picks which tiles must match for the object to be found. Turn off a tile that differs from place to place, such as the grass
  next to a tree.
- **Outline** paints which pixels belong to the object. What you paint counts, also over the colors of the ground. **Take the outline from the pixels** makes a first one from the ground colors.
- Drag an object from the list onto the area to place one by hand. Copies snap to the tiles; hold Shift to move by single pixels.

### Your first object, step by step

A grave is a good one to start with.

1. Press 2 and drag a box around the grave. Stay close to its edge, but take all of it. The box snaps to the tiles.
2. Give it a name. The list on the left says how many times it is here. When that is fewer than you see, open **Tiles** (3) and turn off
   the tiles that show grass, a path or a neighbor.
3. Pick the shape. A grave is a **Block**: a low wall in front and a flat top.
4. Pull the yellow handle to the edge between front and top. The drawing shows that edge, on a grave it is the pale strip at the bottom. The
   light changes along this line, so a wrong height shows as a line across the drawing.
5. Press H and look at the height picture. The object should have its own outline. A box around it means that ground counts as object: open **Outline** (4) and paint it away.
6. Press B a few times. The original and the lit picture should show the same drawing.

For a building add a second part for the porch, with its own front. The higher part wins where two parts lie over each other.

### A whole area, step by step

1. **Heights first.** Take the ground tool (5) and use **Fill** on every plateau and every hollow. One cliff in the drawing is 18 pixels
   high, a double one 36. Link's ground is 0, water lies lower by itself.
2. Mark each stair, ramp and bridge. A bridge has the height of the two banks, else its deck sinks into the water.
3. **Objects next.** Many are known already from other areas. Go through **Not set up yet** from the top: the entry that covers the most
   ground comes first. An entry that has no height, such as a
   path, becomes an object with the shape **Flat**.
4. **Then the lamps** (6), in front of doors and windows.
5. Look at the area in all four times of day. Long shadows of the late afternoon show a wrong height soonest, the night shows a missing lamp.
6. Turn on **Show this area with light in the game**, save, and walk over all borders of the area. A shadow that is cut there comes from a neighbor
   without heights.

### Ground

The ground tool gives tiles a height. **Fill** raises everything up to the next cliff, **Slope** marks a ramp, and the cliffs between two
heights slope by themselves. **Sky** marks the sky beside a mountain, up to the next cliff: no shadow falls on it.

### Light

Drag the sun in the circle at the top right: around for its direction, inwards for its height. The panel on the right holds the time of
day, the color of sun and shade, and the air: clouds, rays, dust, glow.

**Strength of the whole light** applies to every area and every time of day. **Share of it in mist** says how much of it is left in the mist.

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
