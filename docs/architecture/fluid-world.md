# The fluid world

The game without any transition: a place that is left stays in the picture, the next one is there before Link enters it. Six parts can be switched, one bit each (`kFluid_*` in `core/game-hooks/fluid/fluid_world.h`): land, doors, rooms, stairs, bird, special places. All are off under Vanilla Safe and in a race.

## The change runs between two pictures

The game's own code for a change of place stays as it is. When a change begins, its frames run at once, without a picture and without the player's input (`RunHiddenChange`, `RunHiddenDoor`, `RunHiddenRoom`). Afterwards the memory is byte for byte what the original has at the end of the same change, apart from where Link stands at a border and from the list of sprites to draw. Sound orders of those frames are kept and given out afterwards, because the queue of the sound chip holds 16.

## The sleeping places

A second instance of the core is made from the same compiled module with empty imports (`packages/game-core/src/fluid/second-core`). The whole memory of the true core is copied into it, up to the end `WasmFluidMemoryEnd` names, and the free memory behind that takes its pictures. It has the same state, settings and seed then, and nothing it does reaches the player: its calls to the page answer 0.

- A place that was left lives on in a copy. Its enemies walk home (`WasmFluidSleepHere`).
- A neighbour that was never entered is loaded in a copy by the game's own loader (`WasmFluidSleepInArea`). Everything in it sleeps.
- The nearest neighbours have a copy each. Those further away are pictures of a whole area, drawn once and kept (`land-pictures`). The oldest are given up above a limit, and all of them when the story or the world changes.

In play one thing is made ready for each shown picture. After a load up to eight are, behind the first picture.

## One picture

The sleeping places are laid into a buffer of the true core (`WasmFluidUnder`), and the PPU takes a pixel from it wherever the loaded place has no ground. HUD, Link and every figure stand above it. The light's mask, colour entries and figures are merged the same way (`WasmFluidLightPlace`), so whoever reads the frame sees one place: stream page, capture, widgets.

The second byte of a pixel in the light's mask names a figure by its place in the list. Figures of several pictures are numbered on (`shift-names`, `Fluid_MergeLight`).

The hardware shows a background from its second line on: the first row of a picture is the world row below the view's own. So a place's rectangle is raised by one row before it is laid (`raised`).

Behind a door the old place is a cover over the new one (`fluid_cover.c`). It opens around Link and sinks into black.

With light, drawn ground or a season on, a canvas above all layers does this instead (`lit-cover`). It keeps the last finished picture and lets that one give way, so the land outside keeps its light and the first pictures of a new place stay hidden. The core hands it a share and an offset for every pixel (`WasmFluidCoverShares`). The black over what Link has not seen is laid on there too, after light and walls.

## The view

The game's camera stays clamped to the area, because enemies wake by it. The drawn view follows Link freely and is only a shift of what is drawn (`fluid_view.c`). Sprites are kept as far beside the original picture as the widest shift needs.

Some land must not be seen from other land: the desert, the castle from the north, the foot of the mountain from above. What may be seen follows from the place Link stands on (`fluid_bounds.c`), so a limit grows with each step and never begins at a border line. At a hidden corner the picture turns around the corner as he does, at most twice as fast as he walks. `CLOSED_BORDERS` in the app names the pairs of areas.

A pixel of a sleeping place that stands in front of figures carries a mark in its unused byte. The true core hides its own figures there, so Link walks below a crown that belongs to the next area.

## What Link has not seen

A room is divided where the game's own camera stops at a wall (`Fluid_JoinedQuarters`, from the room's layout). Inside a building the next room and the other half of a divided room are black until Link can see through the way there (`fluid_sight.c`). The sight is a straight line over the room's own walking kinds, so it ends at walls, shut doors and cracked walls, and a hidden way shows nothing before the game has opened it. Then the black goes from all of it within 20 frames (`fluid_veil.c`), and it stays uncovered as long as any of it is in the picture. A copy walks through that door by the game's own rules to load the room (`WasmFluidSleepInRoom`).

A room behind an open door he is close to is loaded before he sees it and stays black. `roomsBeside()` names it with a share of 0, so the layers can prepare it.

## Stairs

On a spiral stair the steps the game takes with Link in the dark are kept while they run hidden and shown afterwards (`fluid_stairs.c`): on the old floor, drawn by a copy, until the turn of the stairs, then on the new one. A fall through a hole, in a palace or in the land, is the same with his landing only. Stairs that lead straight on give him back at once, as a door does, and the new floor opens around him meanwhile.

## Ways no walk could show

The mirror, whirlpools, warp tiles, holes in the land and the areas beside the map (`fluid_places.c`) run hidden like a door. The old place gives way around Link, or both waver for the mirror. Where magic carries him, everything stands still for a beat first, while its sound begins (`Fluid_HoldFrame`).

## The rule for enemies

A place starts anew when Link enters it, as in the original. What he killed or drove off returns after the 103 frames two crossings take in the original, counted from the moment he left.

## Places by number

An outdoor area has its own number, a room its number plus `0x1000`. `shownLands()` lists the areas in the picture, the one in play first, `roomsBeside()` the rooms beside the loaded one that are in the picture, `fluidParts()` the parts that are on, and `givesWay()` whether an old place still lies over the new one: a layer that knows only the new place rests until then.
