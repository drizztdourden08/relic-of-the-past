/* @layer renderer-app @kind logic */
import { holdWhileTime } from './hold-while-time';
import { playNamedAction } from './play-named-action';
import { playNamedItem } from './play-named-item';
import { ERROR_CHARS } from './play-turn.constants';
import type { CommandOf, CommandReport, TurnCommand, TurnPads } from './play-turn.type';
import { pressButtons } from './press-buttons';
import { walkToLive } from './walk-to-live';

type Runners = {
  [Kind in TurnCommand['kind']]: (pads: TurnPads, command: CommandOf<Kind>) => Promise<CommandReport>;
};

const refused = (note: string): CommandReport => ({ note: note.slice(0, ERROR_CHARS), refused: true });

const done = (note: string): CommandReport => ({ note, refused: false });

const RUNNERS: Runners = {
  press: async ({ watched }, { buttons, frames, then }) => {
    const pressed = await pressButtons(watched.pad, buttons, { frames, then });
    return 'error' in pressed ? refused(pressed.error) : done(`press ${buttons}`);
  },
  wait: async ({ watched }, { frames }) => {
    await holdWhileTime(watched.pad, 0, frames);
    return done(`wait ${frames}`);
  },
  walkTo: async ({ core, watched }, { point }) => {
    const walked = await walkToLive(core, watched.pad, { point, place: false });
    const at = walked.end ? ` to ${walked.end.x},${walked.end.y}` : '';
    return walked.ok ? done(`walked${at}`) : refused(`walkTo${at}: ${walked.error ?? ''}`);
  },
  use: async ({ core, raw, watched }, order) => {
    const used = await playNamedItem(core, { menu: raw, play: watched.pad }, order);
    return used.ok ? done(`used ${order.item}`) : refused(`use ${order.item}: ${used.error ?? ''}`);
  },
  action: async ({ core, watched }, order) => {
    const played = await playNamedAction(core, watched.pad, order);
    const { effect } = played as { effect?: string };
    return played.ok ? done(`${order.action}: ${effect ?? 'done'}`) : refused(`${order.action}: ${played.error ?? ''}`);
  },
};

const runCommand = async <Kind extends TurnCommand['kind']>(pads: TurnPads, command: CommandOf<Kind>): Promise<CommandReport> => {
  const run = RUNNERS[command.kind as Kind] as Runners[Kind];
  try {
    return await run(pads, command);
  } catch (error) {
    return refused(error instanceof Error ? error.message : String(error));
  }
};

export { runCommand };
