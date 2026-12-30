/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, WorldMapSide } from '@rotp/game-core';
import { toolArg } from '../../dev-tools/tool-arg';
import type { ToolArg } from '../../dev-tools/dev-tools.type';
import { WORLD_OPTIONS } from './fly.constants';

const landingWorld = (core: DevCore, asked: ToolArg): WorldMapSide =>
  toolArg.word(asked, WORLD_OPTIONS) ?? (devTeleport.playState(core).darkWorld ? 'dark' : 'light');

export { landingWorld };
