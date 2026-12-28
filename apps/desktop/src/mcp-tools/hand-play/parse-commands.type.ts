/* @layer renderer-app @kind types */
import type { COMMAND_KEYS } from './play-turn.constants';

type CommandSource = Record<string, unknown>;

type CommandKey = (typeof COMMAND_KEYS)[number];

export type { CommandKey, CommandSource };
