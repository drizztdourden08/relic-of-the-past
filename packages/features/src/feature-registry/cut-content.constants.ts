/* @layer shared @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { FeatureDef } from '../feature.type';

const CUT_CONTENT_ROWS: readonly Pick<FeatureDef, 'id' | 'label' | 'userMessage' | 'description' | 'flag' | 'bit' | 'default'>[] = [
  {
    id: 'skullStatue',
    label: msg('features:feature.skullStatue.label'),
    userMessage: msg('features:feature.skullStatue.message'),
    description: 'Draws the big skull held by background sheet 37 in the back rooms of Skull Woods. Tiles only: collision and the room data stay as they are (core/game-hooks/cut_skull_statue.c).',
    flag: 'kCutContent_SkullStatue',
    bit: 2097152,
    default: true,
  },
  {
    id: 'quarterMagic',
    label: msg('features:feature.quarterMagic.label'),
    userMessage: msg('features:feature.quarterMagic.message'),
    description: 'The fairy of the pond in the Pyramid writes 2 to the magic consumption byte when a Link with half magic throws the powder in, and the magic costs take their third column, with a true quarter for the lamp and the cape. The fortune teller has a reading about it. Off while a randomizer session runs, local or online (core/game-hooks/cut_quarter_magic.c).',
    flag: 'kCutContent_QuarterMagic',
    bit: 4194304,
    default: false,
  },
  {
    id: 'duckWingFrame',
    label: msg('features:feature.duckWingFrame.label'),
    userMessage: msg('features:feature.duckWingFrame.message'),
    description: 'The picture upload of the flute duck runs for its first frame too, which the original skips because that frame has the value 0 (core/game-hooks/cut_duck_wing.c).',
    flag: 'kCutContent_DuckWingFrame',
    bit: 8388608,
    default: true,
  },
  {
    id: 'bullyFriendSad',
    label: msg('features:feature.bullyFriendSad.label'),
    userMessage: msg('features:feature.bullyFriendSad.message'),
    description: 'The kicked friend of the Dark World bully draws the sad pictures of sprite sheet 43, which only a Japanese ROM holds. Without that sheet in the Japanese graphics pack nothing changes (core/game-hooks/cut_bully_friend.c).',
    flag: 'kCutContent_BullyFriendSad',
    bit: 16777216,
    default: true,
  },
  {
    id: 'soldierHelmets',
    label: msg('features:feature.soldierHelmets.label'),
    userMessage: msg('features:feature.soldierHelmets.message'),
    description: 'About half the soldiers of seven kinds (0x41, 0x42, 0x43, 0x45, 0x46, 0x47, 0x4B) show the horned head of sprite sheet 19 wherever the head sheet of the light world is loaded. Only the picture changes: OAM, video memory and game state stay as they are. The choice comes from the place the soldier was loaded from, never from the random number generator of the game (core/game-hooks/cut_soldier_helmet.c).',
    flag: 'kCutContent_SoldierHelmets',
    bit: 33554432,
    default: true,
  },
  {
    id: 'cannonTroopers',
    label: msg('features:feature.cannonTroopers.label'),
    userMessage: msg('features:feature.cannonTroopers.message'),
    description: 'Sprite 0x6B runs its soldier half and replaces listed enemies of the Castle Tower rooms whose sheets hold his pictures, in randomizer sessions too: no post holds a key and he counts toward the same clear checks (core/game-hooks/cut_cannon_trooper.c).',
    flag: 'kCutContent_CannonTroopers',
    bit: 67108864,
    default: true,
  },
  {
    id: 'largeHylianGlyphs',
    label: msg('features:feature.largeHylianGlyphs.label'),
    userMessage: msg('features:feature.largeHylianGlyphs.message'),
    description: 'The three Hylian glyphs of the dialogue font are drawn from the Japanese dialogue font of the Japanese graphics pack. Without that font nothing changes (core/game-hooks/cut_hylian_glyphs.c).',
    flag: 'kCutContent_LargeHylianGlyphs',
    bit: 134217728,
    default: true,
  },
  {
    id: 'wantedSignName',
    label: msg('features:feature.wantedSignName.label'),
    userMessage: msg('features:feature.wantedSignName.message'),
    description: 'The wanted sign message gets the file name on a line of its own after the portrait (core/game-hooks/cut_wanted_sign.c).',
    flag: 'kCutContent_WantedSignName',
    bit: 268435456,
    default: true,
  },
  {
    id: 'originalEasternSymbol',
    label: msg('features:feature.originalEasternSymbol.label'),
    userMessage: msg('features:feature.originalEasternSymbol.message'),
    description: 'Tile 40 of background sheets 25 and 26 comes from the Japanese graphics pack. Without those tiles nothing changes (core/game-hooks/cut_eastern_symbol.c).',
    flag: 'kCutContent_EasternSymbol',
    bit: 536870912,
    default: true,
  },
];

const CUT_CONTENT_FEATURES: FeatureDef[] = CUT_CONTENT_ROWS.map((row): FeatureDef => ({
  ...row,
  group: 'Quality of life',
  kind: 'features0-bit',
  origin: 'relic',
  word: 4,
  requires: [],
  affectsVanillaParity: true,
  live: true,
}));

export { CUT_CONTENT_FEATURES };
