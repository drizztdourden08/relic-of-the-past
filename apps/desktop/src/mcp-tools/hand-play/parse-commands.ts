/* @layer renderer-app @kind logic */
import { PRESS_FRAMES } from '@app/boot/input-script/input-script.constants';
import { MAX_PRESS_FRAMES } from '../dev-tools/dev-tools.constants';
import { USE_FRAMES, USE_IDLE_FRAMES } from './ground-items.constants';
import { COMMAND_KEYS, COMMANDS_SHAPE, MAX_COMMANDS } from './play-turn.constants';
import type { ParsedCommand, ParsedCommands, TurnCommand } from './play-turn.type';
import type { CommandKey, CommandSource } from './parse-commands.type';

const isObject = (value: unknown): value is CommandSource => value !== null && typeof value === 'object' && !Array.isArray(value);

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

const pressOf = ({ press, frames, then }: CommandSource): TurnCommand | null => {
  const buttons = textOf(press);
  return buttons === undefined
    ? null
    : { kind: 'press', buttons, frames: framesOf(frames) ?? PRESS_FRAMES, then: framesOf(then) ?? 0 };
};

const itemUseOf = ({ use, direction, frames, then }: CommandSource): TurnCommand | null => {
  const item = textOf(use);
  return item === undefined ? null : {
    kind: 'use', item, direction: textOf(direction), frames: framesOf(frames) ?? USE_FRAMES, then: framesOf(then) ?? USE_IDLE_FRAMES,
  };
};

const actionOf = ({ action, direction, frames, then }: CommandSource): TurnCommand | null => {
  const move = textOf(action);
  return move === undefined
    ? null
    : { kind: 'action', action: move, direction: textOf(direction), frames: framesOf(frames), then: framesOf(then) };
};

const readCommand = (key: CommandKey, source: CommandSource): TurnCommand | null => {
  switch (key) {
    case 'press': return pressOf(source);
    case 'wait': return waitOf(source.wait);
    case 'walkTo': return walkOf(source.walkTo);
    case 'use': return itemUseOf(source);
    case 'action': return actionOf(source);
  }
};

const parseOne = (source: unknown): ParsedCommand | null => {
  if (!isObject(source)) return null;
  const [key, ...more] = COMMAND_KEYS.filter((name) => name in source);
  if (key === undefined || more.length > 0) return null;
  const command = readCommand(key, source);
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
  if (!Array.isArray(entries)) return { error: `NOTHING WAS DONE, commands is not a JSON array: ${COMMANDS_SHAPE}` };
  if (entries.length > MAX_COMMANDS) {
    return { error: `NOTHING WAS DONE: ${entries.length} commands were given and one turn takes ${MAX_COMMANDS} at most. Send them in two turns` };
  }
  const list = entries.map(parseOne);
  const bad = list.findIndex((entry) => entry === null);
  if (bad >= 0) return { error: `NOTHING WAS DONE, command ${bad + 1} is not understood: ${COMMANDS_SHAPE}` };
  return { list: list.filter((entry) => entry !== null) };
};

export { parseCommands };
