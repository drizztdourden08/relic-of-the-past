/* @layer packages @kind constants */
import type { EventEntry } from './event-entry.type';

const CHANGE_EVENTS: Readonly<Record<string, EventEntry>> = {
  pad: {
    when: 'At the start of every frame, before the game reads the buttons.',
    value: 'the held buttons as a sum of bits, see the table of buttons', about: 'always 0', answer: 'the buttons the game reads, as a sum of the same bits',
    example: `const UP = 0x10;
const DOWN = 0x20;

defineRules({
  pad: (_, buttons) => {
    const rest = buttons & ~(UP | DOWN);
    return rest | ((buttons & UP) !== 0 ? DOWN : 0) | ((buttons & DOWN) !== 0 ? UP : 0);
  },
});`,
  },
  hurt: {
    when: 'When the player loses health in any way but a fall: a touch, a shot, a spike, an own bomb. The event cannot tell which. It is not called for a loss of 0, a blocked shot for example.',
    value: 'the health it takes, in eighths of a heart, after the mail did its part. Usual sizes are 2, 4, 8, 16, 24 and 32, and less with better mail, down to 1', about: 'always 0', answer: 'the health to take, 0 up to the health the player has. A mod that stands lower in the list can still change it',
    example: `defineRules({
  hurt: (_, loss) => Math.floor(loss / 2),
});`,
  },
  fall: {
    when: 'When the player falls into a pit that takes health. A pit that leads to another room or to the floor below takes none and does not call it, and neither does deep water. The player is still in the room of the pit, so `game.room` is that room.',
    value: 'the health it takes, in eighths of a heart. In the original game always 8, also when less is left', about: 'always 0', answer: 'the health to take, 0 up to the health the player has',
    example: `defineRules({
  fall: () => 0,
});`,
  },
  harm: {
    when: 'When a sprite takes harm from the player: from the sword, an arrow, a bomb, a rod, a thrown thing or anything else.',
    value: 'the health it takes from the sprite, in points', about: 'the type of the sprite', answer: 'the points to take, 0 to 248',
    example: `defineRules({
  harm: (_, points, type) => (type === 0x41 ? points * 2 : points),
});`,
  },
  drop: {
    when: 'When a defeated enemy leaves something behind, about half a second after `killed`, when its last picture is gone. An enemy that leaves nothing does not call it, and neither does one that always leaves the same thing, such as a key. So this event changes what is left, it cannot make every enemy leave something, and it cannot make one leave nothing. See "Every enemy leaves a heart" in the topic "Numbers of the game" for that.',
    value: 'the type of the thing, see the table of drops', about: 'the place in the list the game took it from. It does not say which enemy it was', answer: 'another type, 0xd8 to 0xe3',
    example: `defineRules({
  drop: ({ random }, thing) => (random() < 0.25 ? 0xe3 : thing),
});`,
  },
  walk: {
    when: 'In every frame in which the player walks or carries something. Not while running, swimming, standing on a stair or in a doorway, wading through shallow water or high grass, or when something pushes the player.',
    value: 'the pace in sixteenths of a pixel for each frame. 24 is the usual one, 16 on a slant', about: 'always 0', answer: 'the pace, 0 to 48. It is cut to a whole number, so round it yourself: `Math.round(pace * 1.2)`',
    example: `defineRules({
  walk: ({ settings }, pace) => (settings.fast ? Math.round(pace * 1.2) : pace),
});`,
  },
  magic: {
    when: 'When the player uses an item that takes magic, before the game looks whether there is enough. The full meter is 128. With an empty meter the item does not work, whatever the answer is.',
    value: 'the magic it takes', about: 'the row of the item: 0 rods, 1 medallions, 2 powder, 4 the red cane, 6 lamp, 8 the blue cane', answer: 'the magic to take, 0 to 128',
    example: `defineRules({
  magic: (_, cost, row) => (row === 6 ? 0 : cost),
});`,
  },
  chest: {
    when: 'When the player opens a chest.',
    value: 'the number of the item inside, see the table of items', about: 'the room times 8, plus the place of the chest in the room, 0 to 7', answer: 'another item, 0 to 0x4b. Any other number leaves the chest as it is. In a seed the item of the seed always wins',
    example: `defineRules({
  chest: (_, item, chest) => {
    const room = chest >> 3;
    return room === 0x104 ? 0x46 : item;
  },
});`,
  },
  price: {
    when: 'When one of the two sellers without a shelf names a price. The shelves of all shops are the event `shop`.',
    value: 'the usual price in rupees', about: '0 the seller behind the waterfall, 1 the seller with the bottle', answer: 'the price, 0 to 999',
    example: `defineRules({
  price: (_, price) => Math.ceil(price / 2),
});`,
  },
  shop: {
    when: 'In every frame, for each shelf of a shop in sight. The answer is the price that is shown and paid, so a changed setting counts at once. The two sellers without a shelf are the event `price`.',
    value: 'the usual price in rupees', about: 'the type of the shelf times 256, plus the number of the good', answer: 'the price, 0 to 999. A shelf that a seed filled is not asked',
    example: `defineRules({
  shop: (_, price) => Math.floor(price / 2),
});`,
  },
  talk: {
    when: 'When the player talks to a person of a mod, before the text box opens. People of the game do not call it.',
    value: 'the number of the line the person says', about: 'the number of the person, for `game.nameOf`. People of other mods call it too', answer: 'the number of another line, from `game.line`. A number without a line leaves it as it is',
    example: `defineRules({
  talk: ({ game, memory }, line, person) => {
    if (game.nameOf(person) !== 'host') return;
    memory.talks = (memory.talks ?? 0) + 1;
  },
});`,
  },
  music: {
    when: 'When the player goes through an entrance and the game chooses the song behind it.',
    value: 'the number of the song', about: 'the number of the entrance', answer: 'another song, 1 to 31',
    example: `defineRules({
  music: (_, song, entrance) => (entrance === 1 ? 7 : song),
});`,
  },
  song: {
    when: 'When any song begins, wherever it comes from.',
    value: 'the number of the song', about: 'always 0', answer: 'another song, 1 to 31',
    example: `defineRules({
  song: (_, song) => (song === 2 ? 7 : song),
});`,
  },
  sound: {
    when: 'When the game plays a sound.',
    value: 'the number of the sound, 1 to 63', about: 'the channel: 0 the lasting sounds of a place, 1 and 2 single sounds. The same number is another sound on each channel', answer: '0 for silence, else 1 to 63, on channel 0 only 1 to 24. Any other number leaves the sound as it is',
    example: `defineRules({
  sound: (_, sound, channel) => (channel === 0 ? 0 : sound),
});`,
  },
  sprite: {
    when: 'In every frame, for each sprite in play whose type stands in the list `sprites` beside the events. Without that list it is never called. It comes right before the game moves the sprite, so what you write to the places of the sprite counts in the same frame.',
    value: 'always 0', about: 'the type of the sprite times 256, plus its place among the 16 sprites', answer: '1 to leave the sprite out for this frame: the game neither moves nor draws it, so it stands still, cannot be seen, and does not hurt, block or answer. 0 leaves it to the game',
    example: `defineRules({
  sprites: [0x41],
  sprite: ({ ram }) => {
    const isGone = (ram.read(0x1a) & 0x80) !== 0;
    return isGone ? 1 : 0;
  },
});`,
  },
};

export { CHANGE_EVENTS };
