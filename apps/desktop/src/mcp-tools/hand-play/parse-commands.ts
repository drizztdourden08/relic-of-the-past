/* @layer renderer-app @kind logic */
import { PRESS_FRAMES } from '@app/boot/input-script/input-script.constants';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { USE_FRAMES, USE_IDLE_FRAMES } from './ground-items.constants';
import { COMMAND_KEYS, COMMANDS_SHAPE, MAX_COMMANDS } from './play-turn.constants';
import type { ParsedCommand, ParsedCommands, TurnCommand } from './play-turn.type';

type Source = Record<string, unknown>;

const isObject = (value: unknown): value is Source => value !== null && typeof value === 'object' && !Array.isArray(value);

const framesOf = (value: unknown): number | undefined =>
  (typeof value === 'number' && Number.isFinite(value) ? Math.min(MAX_PRESS_FRAMES, Math.max(0, Math.trunc(value))) : undefined);

const textOf = (value: unknown): string | undefined => (typeof value === 'string' ? value.trim() : undefined);

const walkOf = (target: unknown): TurnCommand | null => {
  if (!isObject(target) || typeof target.x !== 'number' || typeof target.y !== 'number') return null;
  return { kind: 'walkTo', point: { x: Math.trunc(target.x), y: Math.trunc(target.y) } };
};

const waitOf = (value: unknown): TurnCommand | null => {
  const frames = framesOf(value);
  return frames === undefined ? null : { kind: 'wait', frames };
};

const READERS: Readonly<Record<(typeof COMMAND_KEYS)[number], (source: Source) => TurnCommand | null>> = {
  press: ({ press, frames, then }) => {
    const buttons = textOf(press);
    return buttons === undefined
      ? null
      : { kind: 'press', buttons, frames: framesOf(frames) ?? PRESS_FRAMES, then: framesOf(then) ?? 0 };
  },
  wait: ({ wait }) => waitOf(wait),
  walkTo: ({ walkTo }) => walkOf(walkTo),
  use: ({ use, direction, frames, then }) => {
    const item = textOf(use);
    return item === undefined ? null : {
      kind: 'use', item, direction: textOf(direction), frames: framesOf(frames) ?? USE_FRAMES, then: framesOf(then) ?? USE_IDLE_FRAMES,
    };
  },
  action: ({ action, direction, frames, then }) => {
    const move = textOf(action);
    return move === undefined
      ? null
      : { kind: 'action', action: move, direction: textOf(direction), frames: framesOf(frames), then: framesOf(then) };
  },
};

const parseOne = (source: unknown): ParsedCommand | null => {
  if (!isObject(source)) return null;
  const [key, ...more] = COMMAND_KEYS.filter((name) => name in source);
  if (key === undefined || more.length > 0) return null;
  const command = READERS[key](source);
  return command ? { command, source } : null;
};

const listOf = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

const parseCommands = (text: string | undefined): ParsedCommands => {
  const entries = listOf(text ?? '[]');
  if (!Array.isArray(entries) || entries.length > MAX_COMMANDS) return { error: COMMANDS_SHAPE };
  const list = entries.map(parseOne);
  const bad = list.findIndex((entry) => entry === null);
  if (bad >= 0) return { error: `command ${bad + 1} is not understood, so nothing was done: ${COMMANDS_SHAPE}` };
  return { list: list.filter((entry) => entry !== null) };
};

export { parseCommands };
