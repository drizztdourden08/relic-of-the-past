/* @layer renderer-app @kind logic */
import type { HandExit } from '@rotp/navigation';
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import type { LiveScreen } from './hand-play.type';

type ExitLookup = { exit: HandExit } | { refusal: DevToolResult };

const findExit = (live: LiveScreen, id: string | undefined): ExitLookup => {
  const { exits } = live.screen;
  const exit = exits.find((candidate) => candidate.id === id);
  if (exit) return { exit };
  const wanted = (id ?? '').toLowerCase();
  const near = exits
    .filter((candidate) => wanted !== ''
      && (candidate.id.toLowerCase().includes(wanted) || candidate.label.toLowerCase().includes(wanted)))
    .map((candidate) => candidate.id);
  return {
    refusal: {
      ok: false,
      error: `no exit "${id ?? ''}" on the screen Link is on; rotp_list_exits gives the ids of this screen`,
      nearMatches: near.length > 0 ? near : exits.map((candidate) => candidate.id),
    },
  };
};

export { findExit };
