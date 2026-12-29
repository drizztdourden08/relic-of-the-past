/* @layer renderer-app @kind logic */
import { devMemory, readLandings } from '@rotp/game-core';
import type { BirdLandings, TeleportReport } from '@rotp/game-core';
import { linkStatus } from '../link-status';
import { ownsItem } from '../owns-item';
import { sceneText } from '../scene-text';
import {
  AT_WEATHERVANE, BUNNY, DARK_WORLD, FLUTE, FLUTE_ASLEEP, FLUTE_RAM, HANDS_FULL, INDOORS, NO_FLUTE, NOT_OFFERED, SPECIAL_AREA,
  WEATHERVANE,
} from './fly.constants';
import type { FlyRun } from './fly.type';
import { SPECIAL_AREAS_FROM } from '../hand-play.constants';

const isAtWeathervane = ({ index, world }: TeleportReport): boolean => index === WEATHERVANE.area
  && world.x >= WEATHERVANE.left && world.x < WEATHERVANE.right && world.y >= WEATHERVANE.top && world.y < WEATHERVANE.bottom;

const placeRefusal = ({ indoors, index, darkWorld }: TeleportReport, landings: BirdLandings | null): string | null => {
  if (indoors) return INDOORS;
  if (index >= SPECIAL_AREAS_FROM) return SPECIAL_AREA;
  return darkWorld && landings === null ? DARK_WORLD : null;
};

const linkRefusal = ({ core }: FlyRun, landings: BirdLandings | null): string | null => {
  if (!ownsItem(core, FLUTE)) return NO_FLUTE;
  const { bunny, carrying } = linkStatus(core);
  if (bunny && landings === null) return BUNNY;
  return carrying ? HANDS_FULL : null;
};

const flyRefusal = (run: FlyRun, report: TeleportReport): string | null => {
  const { core, landing, world } = run;
  const landings = readLandings(core);
  const refusal = sceneText(core, report) ?? placeRefusal(report, landings) ?? linkRefusal(run, landings);
  if (refusal) return refusal;
  if (devMemory.read(core, 'ram', FLUTE_RAM) === FLUTE_ASLEEP && isAtWeathervane(report)) return AT_WEATHERVANE;
  return landings === null || landings[world].includes(landing) ? null : NOT_OFFERED;
};

export { flyRefusal };
