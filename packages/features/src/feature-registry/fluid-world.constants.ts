/* @layer shared @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { FeatureDef } from '../feature.type';
import { FLUID_WORLD_MASTER } from '../fluid-world/fluid-world-keys.constants';

const FLUID_WORLD_ROWS: readonly Pick<FeatureDef, 'id' | 'label' | 'userMessage' | 'description'>[] = [
  {
    id: 'fluidWorld',
    label: msg('settings-gameplay:fluid-world.label'),
    userMessage: msg('settings-gameplay:fluid-world.description'),
    description: 'Master switch: the core gets one mask with a bit for each part below that is on (WasmFluidSet, core/game-hooks/fluid). A change while playing counts from the next change of place on. Off in races.',
  },
  {
    id: 'fluidLand',
    label: msg('settings-gameplay:fluid-land.label'),
    userMessage: msg('settings-gameplay:fluid-land.description'),
    description: 'Bit 0: the next outdoor area is drawn and walked on before the change, which then runs between two pictures.',
  },
  {
    id: 'fluidDoors',
    label: msg('settings-gameplay:fluid-doors.label'),
    userMessage: msg('settings-gameplay:fluid-doors.description'),
    description: 'Bit 1: houses, caves and palaces open around the player at the door, and the outside goes black.',
  },
  {
    id: 'fluidRooms',
    label: msg('settings-gameplay:fluid-rooms.label'),
    userMessage: msg('settings-gameplay:fluid-rooms.description'),
    description: 'Bit 2: the next room shows through an open door as far as the sight reaches.',
  },
  {
    id: 'fluidStairs',
    label: msg('settings-gameplay:fluid-stairs.label'),
    userMessage: msg('settings-gameplay:fluid-stairs.description'),
    description: 'Bit 3: stairs and pits change the floor around the player, and a hole shows the floor below it.',
  },
  {
    id: 'fluidBird',
    label: msg('settings-gameplay:fluid-bird.label'),
    userMessage: msg('settings-gameplay:fluid-bird.description'),
    description: 'Bit 4: the bird carries the player over the land. Death Mountain is loaded as in the original.',
  },
  {
    id: 'fluidPlaces',
    label: msg('settings-gameplay:fluid-places.label'),
    userMessage: msg('settings-gameplay:fluid-places.description'),
    description: 'Bit 5: whirlpools, mist, warp tiles, the mirror and the ways to the special areas have a change of their own.',
  },
];

const FLUID_WORLD_FEATURES: FeatureDef[] = FLUID_WORLD_ROWS.map((row) => ({
  ...row,
  group: 'Fluid world',
  kind: 'host-event',
  origin: 'relic',
  default: row.id !== FLUID_WORLD_MASTER,
  requires: row.id === FLUID_WORLD_MASTER ? [] : [FLUID_WORLD_MASTER],
  affectsVanillaParity: true,
  live: true,
}));

export { FLUID_WORLD_FEATURES };
