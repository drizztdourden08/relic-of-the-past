/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { presetOf } from '@rotp/play-together';
import { localTogether } from '@app/game/together';
import { usePlayerNamesStore } from '@app/stores/player-names-store';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';
import { NOT_OFFERED, SHARE_OPTIONS, TOGETHER_ACTIONS } from './play-together-tool.constants';

const togetherNow = (): object => {
  const rules = localTogether.rules();
  return {
    joined: localTogether.isJoined(),
    groups: rules?.groups ?? [],
    preset: rules === null ? null : presetOf(rules),
    seen: usePlayerNamesStore.getState().names.map(({ name }) => name),
  };
};

const playTogetherTool = defineMcpTool({
  name: MCP_TOOL_NAMES.playTogether,
  description: 'Joins or leaves the shared game of this computer, or reads it. Every copy started with --play-together '
    + 'reaches the same one; the first to join picks what is shared, and a later choice is ignored. The reply has '
    + 'joined, groups (what is shared), preset, and seen, the names of the players in the same place.',
  destructive: true,
  args: {
    action: { type: 'string', label: 'what to do', options: TOGETHER_ACTIONS },
    name: { type: 'string', label: 'the name others see, needed to join; keep the same one to come back', optional: true },
    share: { type: 'string', label: 'what is shared, everything when left out', options: SHARE_OPTIONS, optional: true },
  },
  run: (args) => runDevTool(() => {
    if (!localTogether.isOffered()) return { ok: false, error: NOT_OFFERED };
    const name = toolArg.text(args.name)?.trim() ?? '';
    if (args.action === 'join' && name === '') return { ok: false, error: 'pass the name others see' };
    const share = SHARE_OPTIONS.find(({ value }) => value === args.share)?.value ?? 'everything';
    if (args.action === 'join') localTogether.join({ name, share });
    if (args.action === 'leave') localTogether.leave();
    return { ok: true, ...togetherNow() };
  }),
});

export { playTogetherTool };
