/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { getProfileId } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { openPlay } from './open-play';
import { NAME_SHAPE } from './screenshot-tool.constants';
import { writeNamedSave } from './write-named-save';

const saveStateTool = defineMcpTool({
  name: MCP_TOOL_NAMES.saveState,
  description: 'Writes a named manual save of the game as it is now into the profile that is playing, the same save the '
    + 'app makes by hand. A launch started with --auto-state=<name> loads it again. Needs normal play, so close text '
    + 'boxes and menus first. A name that exists is refused unless overwrite is true; quick slots and other saves are '
    + 'never touched. The reply gives name, id, replaced, and picture, which says whether the save got its thumbnail.',
  destructive: true,
  args: {
    name: { type: 'string', label: 'save name: letters, digits, - and _, at most 64' },
    overwrite: { type: 'boolean', label: 'replace the save of that name', optional: true },
  },
  run: (args) => runDevTool(async (core) => {
    openPlay(core);
    const name = toolArg.text(args.name) ?? '';
    if (!NAME_SHAPE.test(name)) return { ok: false, error: 'name is letters, digits, - and _, at most 64' };
    const profileId = getProfileId();
    if (profileId === null) return { ok: false, error: 'no profile is playing, so there is nowhere to save' };
    return { ...await writeNamedSave({ profileId, name, overwrite: args.overwrite === true }) };
  }),
});

export { saveStateTool };
