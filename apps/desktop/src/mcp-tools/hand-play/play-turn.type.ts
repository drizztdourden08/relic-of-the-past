/* @layer renderer-app @kind types */
import type { DevCore, Point } from '@rotp/game-core';
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import type { Pad } from './hand-play.type';
import type { PressStop } from './press-watch.type';

type TurnCommand =
  | { kind: 'press'; buttons: string; frames: number; then: number }
  | { kind: 'wait'; frames: number }
  | { kind: 'walkTo'; point: Point }
  | { kind: 'use'; item: string; direction: string | undefined; frames: number; then: number }
  | { kind: 'action'; action: string; direction: string | undefined; frames: number | undefined; then: number | undefined };

type CommandOf<Kind extends TurnCommand['kind']> = Extract<TurnCommand, { kind: Kind }>;

interface ParsedCommand {
  command: TurnCommand;
  source: Record<string, unknown>;
}

type ParsedCommands = { list: ParsedCommand[] } | { error: string };

type TurnStop = PressStop | 'hurt' | 'refused';

interface WatchedPad {
  pad: Pad;
  seen: () => TurnStop | null;
  look: () => void;
}

interface TurnPads {
  core: DevCore;
  raw: Pad;
  watched: WatchedPad;
}

interface CommandReport {
  note: string;
  refused: boolean;
}

interface TurnRun {
  did: string[];
  stopped?: { at: number; reason: string };
  cause?: TurnStop;
  partial?: true;
  left?: Record<string, unknown>[];
}

type TurnPicture =
  | { image: string; path: string; origin: [number, number]; scale: number; size: [number, number] }
  | { error: string };

type TurnReport = DevToolResult & { picture?: unknown };

export type {
  CommandOf, CommandReport, ParsedCommand, ParsedCommands, TurnCommand, TurnPads, TurnPicture, TurnReport, TurnRun, TurnStop, WatchedPad,
};
