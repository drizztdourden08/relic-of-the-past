/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { readLiveTiles } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { OBJECT_KIND_NAMES } from './object-kind-names.constants';
import { NO_LIVE_TILES } from './object-kinds.constants';
import { playNote } from './play-note';
import { readLiveScreen } from './read-live-screen';
import { screenObjects } from './screen-objects';

const listObjectsTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listObjects,
  description: 'Lists the things of the screen Link is on that he can lift, push, hammer, light or step on, read from the '
    + 'live tiles, so one already lifted or broken is gone. Outdoors: bush, sign, light-rock, dark-rock, big-light-rock, '
    + 'big-dark-rock, bonk-rocks, hammer-peg, gravestone, plaque and warp-tile. Indoors: pot, push-block, '
    + 'big-light-rock, bombable-floor, hammer-peg, torch, floor-switch, star-tile, raised-peg and lowered-peg (the '
    + 'crystal barriers). needs names the item the game asks for. tile is the top left 8 px tile, size its width in '
    + 'tiles, and position is where Link stands to cover it, so walk there for a warp-tile, a floor-switch or a '
    + 'star-tile. sides are the spots next to it that Link can reach now, each with the direction to face: give the '
    + 'position to rotp_walk_to, then act with rotp_action or rotp_use_item, or hold the direction with rotp_press to '
    + 'push. An empty sides means nothing next to it is reached; null means the lower floor, where reach is not known. '
    + 'kind lists one kind only, and an unknown kind is refused with the valid ones; counts always has every kind. A push-block does not say whether it can move. A warp '
    + 'tile under a rock shows once the rock is lifted. Crystal switches, levers, statues and people are sprites: read '
    + 'rotp_list_sprites. Hookshot targets are not listed.',
  readOnly: true,
  args: {
    kind: { type: 'string', label: 'list only this kind, such as pot or hammer-peg', optional: true },
  },
  run: (args) => runDevTool((core) => {
    const wanted = toolArg.text(args.kind)?.toLowerCase();
    if (wanted !== undefined && !OBJECT_KIND_NAMES.includes(wanted)) {
      return {
        ok: false,
        error: `no kind is called "${wanted}": use one of ${OBJECT_KIND_NAMES.join(', ')}`,
        nearMatches: OBJECT_KIND_NAMES.filter((kind) => kind.includes(wanted) || wanted.includes(kind)),
      };
    }
    const { report, screen } = readLiveScreen(core);
    const tiles = readLiveTiles(core, report);
    if (!tiles) return { ok: false, error: NO_LIVE_TILES };
    const all = screenObjects(screen, tiles);
    const counts: Record<string, number> = {};
    all.forEach(({ kind }) => { counts[kind] = (counts[kind] ?? 0) + 1; });
    return {
      ok: true,
      playNote: playNote(report),
      counts,
      objects: wanted === undefined ? all : all.filter(({ kind }) => kind === wanted),
    };
  }),
});

export { listObjectsTool };
