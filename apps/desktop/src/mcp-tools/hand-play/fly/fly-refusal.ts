/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import { linkStatus } from '../link-status';
import { ownsItem } from '../owns-item';
import { sceneText } from '../scene-text';
import {
  AT_WEATHERVANE, BUNNY, DARK_WORLD, FLUTE, FLUTE_ASLEEP, FLUTE_RAM, HANDS_FULL, INDOORS, NO_FLUTE, SPECIAL_AREA, WEATHERVANE,
} from './fly.constants';
import { SPECIAL_AREAS_FROM } from '../hand-play.constants';

const isAtWeathervane = ({ index, world }: TeleportReport): boolean => index === WEATHERVANE.area
  && world.x >= WEATHERVANE.left && world.x < WEATHERVANE.right && world.y >= WEATHERVANE.top && world.y < WEATHERVANE.bottom;

const flyRefusal = (core: DevCore, report: TeleportReport): string | null => {
  const scene = sceneText(core, report);
  if (scene) return scene;
  if (report.indoors) return INDOORS;
  if (report.index >= SPECIAL_AREAS_FROM) return SPECIAL_AREA;
  if (report.darkWorld) return DARK_WORLD;
  if (!ownsItem(core, FLUTE)) return NO_FLUTE;
  const { bunny, carrying } = linkStatus(core);
  if (bunny) return BUNNY;
  if (carrying) return HANDS_FULL;
  return devMemory.read(core, 'ram', FLUTE_RAM) === FLUTE_ASLEEP && isAtWeathervane(report) ? AT_WEATHERVANE : null;
};

export { flyRefusal };
