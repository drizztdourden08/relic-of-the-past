/* @layer renderer-app @kind constants */
import type { TurnStop } from './play-turn.type';
import { STOP_TEXTS } from './press-watch.constants';

const MAX_COMMANDS = 12;
const SETTLE_FRAMES = 30;
const REDRAW_FRAMES = 1;
const PAINT_FRAMES = 6;
const PICTURE_SCALE = 3;
const PICTURE_SELECTOR = '.game-layer__fx-canvas:not(.game-layer__fx-canvas--hidden)';
const PICTURE_NAME = 'rotp-turn';
const NEAREST_COUNT = 8;
const ERROR_CHARS = 140;
const COMMAND_KEYS = ['press', 'wait', 'walkTo', 'use', 'action'] as const;
const SETTLE_CAUSES: readonly (TurnStop | undefined)[] = ['dialogue', 'menu', 'screen-changed'];
const STOP_REASONS: Readonly<Record<TurnStop, string>> = { ...STOP_TEXTS, hurt: 'Link was hurt', refused: 'the command was refused' };
const COMMANDS_SHAPE = 'commands is a JSON array of 0 to 12 objects: {"press":"A","frames":3,"then":0}, {"wait":30}, '
  + '{"walkTo":{"x":100,"y":200}}, {"use":"lamp","direction":"up"} or {"action":"sword","direction":"up"}';

export {
  COMMAND_KEYS, COMMANDS_SHAPE, ERROR_CHARS, MAX_COMMANDS, NEAREST_COUNT, PAINT_FRAMES, PICTURE_NAME, PICTURE_SCALE,
  PICTURE_SELECTOR, REDRAW_FRAMES, SETTLE_CAUSES, SETTLE_FRAMES, STOP_REASONS,
};
