/* @layer renderer-app @kind constants */
import type { TurnStop } from './play-turn.type';
import { STOP_TEXTS } from './press-watch.constants';

const MAX_COMMANDS = 30;
const SETTLE_FRAMES = 30;
const REDRAW_FRAMES = 1;
const FADE_FRAMES = 300;
const FADE_STEP_FRAMES = 2;
const BRIGHTNESS_RAM = 0x13;
const FULL_BRIGHTNESS = 0x0f;
const PAINT_FRAMES = 6;
const PICTURE_SCALE = 3;
const PICTURE_SELECTOR = '.game-layer__fx-canvas:not(.game-layer__fx-canvas--hidden)';
const PICTURE_NAME = 'rotp-turn';
const NEAREST_COUNT = 8;
const NO_SCREEN = -1;
const ERROR_CHARS = 260;
const COMMAND_KEYS = ['press', 'wait', 'walkTo', 'use', 'action'] as const;
const SETTLE_CAUSES: readonly (TurnStop | undefined)[] = ['dialogue', 'menu', 'screen-changed'];
const STOP_REASONS: Readonly<Record<TurnStop, string>> = { ...STOP_TEXTS, hurt: 'Link was hurt', refused: 'the command was refused' };
const COMMANDS_SHAPE = 'commands is a JSON array of 0 to 30 objects: {"press":"A","frames":3,"then":0}, {"wait":30}, '
  + '{"walkTo":{"x":100,"y":200}}, {"use":"lamp","direction":"up"} or {"action":"sword","direction":"up"}';

export {
  BRIGHTNESS_RAM, COMMAND_KEYS, COMMANDS_SHAPE, ERROR_CHARS, FADE_FRAMES, FADE_STEP_FRAMES, FULL_BRIGHTNESS, MAX_COMMANDS, NEAREST_COUNT, NO_SCREEN, PAINT_FRAMES, PICTURE_NAME, PICTURE_SCALE,
  PICTURE_SELECTOR, REDRAW_FRAMES, SETTLE_CAUSES, SETTLE_FRAMES, STOP_REASONS,
};
