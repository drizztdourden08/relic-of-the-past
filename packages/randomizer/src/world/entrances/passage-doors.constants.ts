/* @layer shared-game @kind constants */
import type { PassageDoor } from './entrances.type';

const PASSAGE_DOORS: readonly PassageDoor[] = [
  { id: 'elder-west', kind: 'passage', world: 'light', cave: 'elder', side: 'west', way: 'Elder House (West)', back: 'Elder House Exit (West)', spot: 12, entrance: 0x0d, room: 0xf2, area: 0x18 },
  { id: 'elder-east', kind: 'passage', world: 'light', cave: 'elder', side: 'east', way: 'Elder House (East)', back: 'Elder House Exit (East)', spot: 13, entrance: 0x0e, room: 0xf3, area: 0x18 },
  { id: 'brothers-west', kind: 'passage', world: 'light', cave: 'brothers', side: 'west', way: 'Two Brothers House (West)', back: 'Two Brothers House Exit (West)', spot: 14, entrance: 0x0f, room: 0xf4, area: 0x28 },
  { id: 'brothers-east', kind: 'passage', world: 'light', cave: 'brothers', side: 'east', way: 'Two Brothers House (East)', back: 'Two Brothers House Exit (East)', spot: 15, entrance: 0x10, room: 0xf5, area: 0x29 },
  { id: 'return-west', kind: 'passage', world: 'light', cave: 'return', side: 'west', way: 'Death Mountain Return Cave (West)', back: 'Death Mountain Return Cave Exit (West)', spot: 45, entrance: 0x2e, room: 0xe6, area: 0x0a },
  { id: 'return-east', kind: 'passage', world: 'light', cave: 'return', side: 'east', way: 'Death Mountain Return Cave (East)', back: 'Death Mountain Return Cave Exit (East)', spot: 46, entrance: 0x2f, room: 0xe7, area: 0x03 },
  { id: 'spectacle-bottom', kind: 'passage', world: 'light', cave: 'spectacle', side: 'bottom', way: 'Spectacle Rock Cave (Bottom)', back: 'Spectacle Rock Cave Exit', spot: 32, entrance: 0x21, room: 0xf9, area: 0x03 },
  { id: 'spectacle-top', kind: 'passage', world: 'light', cave: 'spectacle', side: 'top', way: 'Spectacle Rock Cave', back: 'Spectacle Rock Cave Exit (Top)', spot: 33, entrance: 0x22, room: 0xfa, area: 0x03 },
  { id: 'spectacle-peak', kind: 'passage', world: 'light', cave: 'spectacle', side: 'peak', way: 'Spectacle Rock Cave Peak', back: 'Spectacle Rock Cave Exit (Peak)', spot: 34, entrance: 0x23, room: 0xea, area: 0x03 },
  { id: 'spiral-bottom', kind: 'passage', world: 'light', cave: 'spiral', side: 'bottom', way: 'Spiral Cave (Bottom)', back: 'Spiral Cave Exit', spot: 27, entrance: 0x1c, room: 0xfe, area: 0x05 },
  { id: 'spiral-top', kind: 'passage', world: 'light', cave: 'spiral', side: 'top', way: 'Spiral Cave', back: 'Spiral Cave Exit (Top)', spot: 28, entrance: 0x1d, room: 0xee, area: 0x05 },
  { id: 'ascension-bottom', kind: 'passage', world: 'light', cave: 'ascension', side: 'bottom', way: 'Fairy Ascension Cave (Bottom)', back: 'Fairy Ascension Cave Exit (Bottom)', spot: 25, entrance: 0x1a, room: 0xfd, area: 0x05 },
  { id: 'ascension-top', kind: 'passage', world: 'light', cave: 'ascension', side: 'top', way: 'Fairy Ascension Cave (Top)', back: 'Fairy Ascension Cave Exit (Top)', spot: 26, entrance: 0x1b, room: 0xed, area: 0x05 },
  { id: 'paradox-bottom', kind: 'passage', world: 'light', cave: 'paradox', side: 'bottom', way: 'Paradox Cave (Bottom)', back: 'Paradox Cave Exit (Bottom)', spot: 29, entrance: 0x1e, room: 0xff, area: 0x05 },
  { id: 'paradox-middle', kind: 'passage', world: 'light', cave: 'paradox', side: 'middle', way: 'Paradox Cave (Middle)', back: 'Paradox Cave Exit (Middle)', spot: 30, entrance: 0x1f, room: 0xef, area: 0x05 },
  { id: 'paradox-top', kind: 'passage', world: 'light', cave: 'paradox', side: 'top', way: 'Paradox Cave (Top)', back: 'Paradox Cave Exit (Top)', spot: 31, entrance: 0x20, room: 0xdf, area: 0x05 },
  { id: 'bumper-bottom', kind: 'passage', world: 'dark', cave: 'bumper', side: 'bottom', way: 'Bumper Cave (Bottom)', back: 'Bumper Cave Exit (Bottom)', spot: 21, entrance: 0x16, room: 0xfb, area: 0x4a },
  { id: 'bumper-top', kind: 'passage', world: 'dark', cave: 'bumper', side: 'top', way: 'Bumper Cave (Top)', back: 'Bumper Cave Exit (Top)', spot: 22, entrance: 0x17, room: 0xeb, area: 0x4a },
  { id: 'superbunny-bottom', kind: 'passage', world: 'dark', cave: 'superbunny', side: 'bottom', way: 'Superbunny Cave (Bottom)', back: 'Superbunny Cave Exit (Bottom)', spot: 18, entrance: 0x13, room: 0xf8, area: 0x45 },
  { id: 'superbunny-top', kind: 'passage', world: 'dark', cave: 'superbunny', side: 'top', way: 'Superbunny Cave (Top)', back: 'Superbunny Cave Exit (Top)', spot: 19, entrance: 0x14, room: 0xe8, area: 0x45 },
  { id: 'hookshot-front', kind: 'passage', world: 'dark', cave: 'hookshot', side: 'front', way: 'Hookshot Cave', back: 'Hookshot Cave Exit (South)', spot: 57, entrance: 0x3a, room: 0x3c, area: 0x45 },
  { id: 'hookshot-back', kind: 'passage', world: 'dark', cave: 'hookshot', side: 'back', way: 'Hookshot Cave Back Entrance', back: 'Hookshot Cave Exit (North)', spot: 58, entrance: 0x3b, room: 0x2c, area: 0x45 },
];

export { PASSAGE_DOORS };
