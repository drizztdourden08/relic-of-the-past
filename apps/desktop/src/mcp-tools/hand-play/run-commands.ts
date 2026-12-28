/* @layer renderer-app @kind logic */
import { STOP_REASONS } from './play-turn.constants';
import type { CommandReport, ParsedCommand, TurnPads, TurnRun, TurnStop } from './play-turn.type';
import { runCommand } from './run-command';

const causeOf = ({ raw, watched }: TurnPads, report: CommandReport): TurnStop | null => {
  watched.look();
  const seen = watched.seen();
  if (seen) return seen;
  if (raw.isOutOfTime()) return 'time-limit';
  return report.refused ? 'refused' : null;
};

const stoppedRun = (did: string[], cause: TurnStop, at: number, rest: readonly ParsedCommand[]): TurnRun => ({
  did,
  cause,
  stopped: { at, reason: STOP_REASONS[cause] },
  ...(cause === 'time-limit' ? { partial: true as const } : {}),
  left: rest.map(({ source }) => source),
});

const runCommands = async (pads: TurnPads, commands: readonly ParsedCommand[]): Promise<TurnRun> => {
  const did: string[] = [];
  for (const [index, { command }] of commands.entries()) {
    if (pads.raw.isOutOfTime()) return stoppedRun(did, 'time-limit', index + 1, commands.slice(index));
    const report = await runCommand(pads, command);
    did.push(report.note);
    const cause = causeOf(pads, report);
    if (cause) return stoppedRun(did, cause, index + 1, commands.slice(index + 1));
  }
  return { did };
};

export { runCommands };
