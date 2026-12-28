/* @layer renderer-app @kind logic */
import { holdWhileTime } from './hold-while-time';
import { playNamedAction } from './play-named-action';
import { playNamedItem } from './play-named-item';
import { ERROR_CHARS } from './play-turn.constants';
import type { CommandOf, CommandReport, TurnCommand, TurnPads } from './play-turn.type';
import { pressButtons } from './press-buttons';
import { walkToLive } from './walk-to-live';

const refused = (note: string): CommandReport => ({ note: note.slice(0, ERROR_CHARS), refused: true });

const done = (note: string): CommandReport => ({ note, refused: false });

const runPress = async ({ watched }: TurnPads, { buttons, frames, then }: CommandOf<'press'>): Promise<CommandReport> => {
  const pressed = await pressButtons(watched.pad, buttons, { frames, then });
  return 'error' in pressed ? refused(pressed.error) : done(`press ${buttons}`);
};

const runWait = async ({ watched }: TurnPads, { frames }: CommandOf<'wait'>): Promise<CommandReport> => {
  await holdWhileTime(watched.pad, 0, frames);
  return done(`wait ${frames}`);
};

const runWalk = async ({ core, watched }: TurnPads, { point }: CommandOf<'walkTo'>): Promise<CommandReport> => {
  const walked = await walkToLive(core, watched.pad, { point, place: false });
  const at = walked.end ? ` to ${walked.end.x},${walked.end.y}` : '';
  return walked.ok ? done(`walked${at}`) : refused(`walkTo${at}: ${walked.error ?? ''}`);
};

const runUse = async ({ core, raw, watched }: TurnPads, order: CommandOf<'use'>): Promise<CommandReport> => {
  const used = await playNamedItem(core, { menu: raw, play: watched.pad }, order);
  return used.ok ? done(`used ${order.item}`) : refused(`use ${order.item}: ${used.error ?? ''}`);
};

const runAction = async ({ core, watched }: TurnPads, order: CommandOf<'action'>): Promise<CommandReport> => {
  const played = await playNamedAction(core, watched.pad, order);
  const { effect } = played as { effect?: string };
  return played.ok ? done(`${order.action}: ${effect ?? 'done'}`) : refused(`${order.action}: ${played.error ?? ''}`);
};

const dispatch = (pads: TurnPads, command: TurnCommand): Promise<CommandReport> => {
  switch (command.kind) {
    case 'press': return runPress(pads, command);
    case 'wait': return runWait(pads, command);
    case 'walkTo': return runWalk(pads, command);
    case 'use': return runUse(pads, command);
    case 'action': return runAction(pads, command);
  }
};

const runCommand = async (pads: TurnPads, command: TurnCommand): Promise<CommandReport> => {
  try {
    return await dispatch(pads, command);
  } catch (error) {
    return refused(error instanceof Error ? error.message : String(error));
  }
};

export { runCommand };
