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
    when: 'After the player arrived at another place.',
    value: 'the new place: the number of the room indoors, 0x10000 plus the number of the area outdoors', about: 'the place before, written the same way', answer: NO_ANSWER,
    example: `defineRules({
  room: ({ memory, tell }, place) => {
    memory.places = (memory.places ?? 0) + 1;
    tell('place', { outdoors: place >= 0x10000, number: place & 0xffff, visited: memory.places });
  },
});`,
  },
  item: {
    when: 'When the scene of a received item begins.',
    value: 'the number of the item, see the table of items', about: 'a place in a list of the game, of no use here', answer: NO_ANSWER,
    example: `defineRules({
  item: ({ game }, item) => {
    if (item === 0x17) game.heal(16);
  },
});`,
  },
  killed: {
    when: 'When a sprite is defeated.',
    value: 'the type of the sprite', about: 'its place among the 16 sprites, 0 to 15', answer: NO_ANSWER,
    example: `defineRules({
  killed: ({ memory, tell }) => {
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
    when: 'When a stored file comes into play. `memory` already holds what was stored with it.',
    value: 'always 0', about: 'the place of the file, 0 to 2', answer: NO_ANSWER,
    example: `defineRules({
  opened: ({ memory, tell }) => {
    tell('opened', memory.saves ?? 0);
  },
});`,
  },
};

export { WATCH_EVENTS };
