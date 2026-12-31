/* @layer packages @kind constants */
import type { EventEntry } from './event-entry.type';

const NO_ANSWER = 'none, a returned value is ignored';

const WATCH_EVENTS: Readonly<Record<string, EventEntry>> = {
  frame: {
    when: 'Once for every picture of the game, 60 times a second, after the game did its own work. Also in menus and loads, so look at `game.inPlay` first.',
    value: 'always 0', about: 'always 0', answer: NO_ANSWER,
    example: `defineRules({
  frame: ({ game, memory }) => {
    if (!game.inPlay) return;
    memory.frames = (memory.frames ?? 0) + 1;
    if (memory.frames % 600 === 0) game.heal(8);
  },
});`,
  },
  room: {
    when: 'After the player arrived at another room or outdoor area. Not for the first place after a load or after the mod starts: read `game.room` or `game.area` in `frame` for that.',
    value: 'the new place: the number of the room indoors, 0x129 to 0x13f for the new rooms of mods, 0x10000 plus the number of the area outdoors', about: 'the place before, written the same way', answer: NO_ANSWER,
    example: `defineRules({
  room: ({ memory, tell }, place) => {
    memory.places = (memory.places ?? 0) + 1;
    tell('place', { outdoors: place >= 0x10000, number: place & 0xffff, visited: memory.places });
  },
});`,
  },
  item: {
    when: 'When the scene of a received item begins.',
    value: 'the number of the item, see the table of items. An item of a mod has a number for `game.itemOf`', about: 'a place in a list of the game, of no use here', answer: NO_ANSWER,
    example: `defineRules({
  item: ({ game }, item) => {
    if (item === 0x17) game.heal(16);
  },
});`,
  },
  found: {
    when: 'When the player gets an item of a mod, from a chest or from `game.give`, as he holds it up. Items of the game do not call it: that is the event `item`.',
    value: 'the number of the item, for `game.itemOf`. Items of other mods call it too', about: 'always 0', answer: NO_ANSWER,
    example: `defineRules({
  found: ({ game, memory }, item) => {
    if (game.itemOf(item) === 'charm') memory.charm = true;
  },
});`,
  },
  killed: {
    when: 'When a sprite is defeated, by whatever it was, before it leaves something behind. Its type and its place in the world can still be read at that moment. That is an enemy, a boss or a part of a boss. It is also called for a pot, a bush or a stone that breaks after a throw, which has the type 0xec. An enemy that falls into a pit or sinks in deep water does not call it: its state is 1 or 3 then, see "Sprites".',
    value: 'the type of the sprite', about: 'its place among the 16 sprites, 0 to 15', answer: NO_ANSWER,
    example: `defineRules({
  killed: ({ memory, tell }, type) => {
    if (type === 0xec) return;
    memory.defeated = (memory.defeated ?? 0) + 1;
    tell('defeated', memory.defeated);
  },
});`,
  },
  saved: {
    when: 'When the game stores its file. What you change in `memory` here is stored with it.',
    value: 'always 0', about: 'the place of the file, 0 to 2', answer: NO_ANSWER,
    example: `defineRules({
  saved: ({ memory }) => {
    memory.saves = (memory.saves ?? 0) + 1;
  },
});`,
  },
  opened: {
    when: 'When the player opens a file, also a new one. `memory` already holds what was stored with it, and is `{}` for a file without that. A loaded save state does not call it.',
    value: 'always 0', about: 'the place of the file, 0 to 2', answer: NO_ANSWER,
    example: `defineRules({
  opened: ({ memory, tell }) => {
    tell('opened', memory.saves ?? 0);
  },
});`,
  },
};

export { WATCH_EVENTS };
