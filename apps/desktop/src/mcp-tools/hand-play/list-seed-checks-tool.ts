/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { getSessionState } from '@app/game/randomizer-client';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { openReport } from './open-report';
import { areaChecks } from './seed-checks/area-checks';
import { seedChecks } from './seed-checks/seed-checks';
import { unusedDoorCount } from './seed-checks/unused-door-count';
import { unusedDoorNote } from './seed-checks/unused-door-note';
import { NO_SAVE, NO_SEED, SHOW_OPTIONS, SHOWS } from './seed-checks/seed-checks.constants';
import type { SeedCheckState } from './seed-checks/seed-checks.type';

const listSeedChecksTool = defineMcpTool({
  name: MCP_TOOL_NAMES.listSeedChecks,
  description: 'Lists the checks of the seed over the whole world, by area, as this save has them. state is opened, open-now (the '
    + 'logic of the seed says Link can reach it with what he has), after-step (it opens once he does a story step he can do now, named in opens) or closed. show picks left (not opened yet, the '
    + 'default), open-now, opened, shops or all; area keeps the areas whose name has that text. counts always covers the whole '
    + 'seed. Every good of a shop shelf is a check of its own and carries shelf: place (1 is sold first), item and price (null until Link has seen the shelf with '
    + 'it, in this run of the app; a disguised trap goes by what it looks like until it is bought), bought, '
    + 'onSale (it lies on the shelf now) and shelfCheck, the shelf it belongs to. '
    + 'What lies behind a moved door counts as closed until Link has used that door; note then says how many such doors he can reach. '
    + 'The item behind any other check is not told. rotp_list_items gives the checks of the screen with their places.',
  readOnly: true,
  args: {
    show: { type: 'string', label: 'which checks', optional: true, options: SHOW_OPTIONS },
    area: { type: 'string', label: 'part of an area name, such as Kakariko', optional: true },
  },
  run: (args) => runDevTool((core) => {
    openReport(core);
    const { placement } = getSessionState();
    if (!placement) return { ok: false, error: NO_SEED };
    const checks = seedChecks(core, placement);
    if (!checks) return { ok: false, error: NO_SAVE };
    const countOf = (wanted: SeedCheckState): number => checks.filter(({ state }) => state === wanted).length;
    const show = toolArg.word(args.show, SHOW_OPTIONS) ?? 'left';
    const wanted = toolArg.text(args.area)?.toLowerCase();
    const areas = areaChecks(checks, SHOWS[show]);
    const unused = unusedDoorCount(core, placement);
    return {
      ok: true,
      counts: { opened: countOf('opened'), openNow: countOf('open-now'), afterStep: countOf('after-step'), closed: countOf('closed'), total: checks.length },
      show,
      areas: wanted === undefined ? areas : areas.filter(({ area }) => area.toLowerCase().includes(wanted)),
      ...(unused === 0 ? {} : { note: unusedDoorNote(unused) }),
    };
  }),
});

export { listSeedChecksTool };
