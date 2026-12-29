/* @layer bridge-wasm @kind logic */
import { devTeleport, readLiveSprites, teleportTo } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PreviewSpot } from './enter-quarter.type';
import { BELOW_SPRITE, QUARTER_SIZE, SETTLE_FRAMES } from './sprite-preview.constants';
import { spriteTypesOf } from './sprite-types-of';

const quarterOf = ({ x, y }: PreviewSpot): string => [x, y].map((at) => Math.floor(at / QUARTER_SIZE)).join();

const enterQuarter = (module: EmscriptenModule, target: SpriteTargetRecord): void => {
  const here = devTeleport.playState(module);
  const types = spriteTypesOf(target);
  const spawn = readLiveSprites(module).find(({ type }) => types.includes(type))?.world;
  if (!here.indoors || !spawn || quarterOf(spawn) === quarterOf(here.world)) return;
  const screen = `room:${here.index}`;
  const spot = { x: spawn.x - here.areaOrigin.x, y: spawn.y - here.areaOrigin.y + BELOW_SPRITE };
  const { ok, report } = teleportTo(module, { screen, ...spot, reload: true });
  if (!ok) teleportTo(module, { screen, ...report?.suggestion, reload: true });
  devTeleport.runFrames(module, SETTLE_FRAMES);
};

export { enterQuarter };
