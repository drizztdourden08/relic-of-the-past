/* @layer packages @kind constants */
const ROOM_SPLIT = {
  game: { rooms: { first: 0x000, last: 0x127 }, entrances: { first: 0x00, last: 0x85 } },
  beeShop: { room: 0x128, entrance: 0x88 },
  mods: { rooms: { first: 0x129, last: 0x13f }, entrances: { first: 0x86, last: 0x9d } },
} as const;

export { ROOM_SPLIT };
