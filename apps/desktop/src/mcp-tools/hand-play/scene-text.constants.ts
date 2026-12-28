/* @layer renderer-app @kind constants */
const WALLMASTER = 0x90;

const SCENE_SPRITES: ReadonlySet<number> = new Set([
  0x16, 0x1a, 0x1f, 0x2b, 0x2e, 0x30, 0x31, 0x34, 0x3a, 0x52, 0x57, 0x62, 0x72, 0x73, 0x76, 0xab, 0xad, 0xae, 0xaf, 0xb0, 0xb1,
  0xb6, 0xc0, 0xc1, 0xc8, 0xd6, 0xd7, 0xee,
]);

const POSE_SCENES: Readonly<Record<number, string>> = {
  7: 'an electric shock', 8: 'the Ether medallion', 9: 'the Bombos medallion', 10: 'the Quake medallion', 20: 'the Magic Mirror',
  21: 'the item he holds up', 25: 'the Ether tablet', 26: 'the Bombos tablet', 27: 'the Desert Palace tablet',
};

const HELD_BY_WALLMASTER = 'Link is held by a Wallmaster, which carries him to the entrance of the dungeon: rotp_clear_screen kills it';
const SCENE_HINT = 'the pad does nothing until it ends: call rotp_wait_until play';

export { HELD_BY_WALLMASTER, POSE_SCENES, SCENE_HINT, SCENE_SPRITES, WALLMASTER };
