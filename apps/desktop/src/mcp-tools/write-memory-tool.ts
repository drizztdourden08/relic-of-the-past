/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { devMemory } from '@rotp/game-core';
import {
  BYTE_MAX, HIGH_BYTE_SHIFT, SPACE_OPTIONS, WIDTH_OPTIONS, WORD_BYTES, WORD_MAX,
} from './dev-tools/dev-tools.constants';
import { hexBytes } from './dev-tools/hex-bytes';
import { showsOnHud } from './dev-tools/shows-on-hud';
import { toolArg } from './dev-tools/tool-arg';
import { withMemoryTarget } from './dev-tools/with-memory-target';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const bytesOf = (bytesText: string | undefined, value: number | undefined, width: number): number[] | string => {
  if (bytesText !== undefined) return hexBytes.parse(bytesText) ?? 'bytes is hex pairs such as "0a ff 12"';
  if (value === undefined) return 'pass value (a number, decimal or 0x hex) or bytes (hex pairs)';
  const max = width === WORD_BYTES ? WORD_MAX : BYTE_MAX;
  if (value < 0 || value > max) return `value must be 0 to 0x${max.toString(16)} for width ${width}`;
  return width === WORD_BYTES ? [value & BYTE_MAX, value >> HIGH_BYTE_SHIFT] : [value];
};

const writeMemoryTool = defineMcpTool({
  name: MCP_TOOL_NAMES.writeMemory,
  description: 'Writes bytes of the game\'s memory, with no linked effect: a status with a rule of its own goes through '
    + 'rotp_status_set. space is ram or save, address an offset in it (decimal or 0x hex). Pass value with width 1 or 2, '
    + 'or bytes as hex pairs. A range outside the space is refused and nothing is written. The reply holds the bytes '
    + 'before and after, read back from the core. When the range holds a value the HUD shows (items, rupees, hearts, '
    + 'magic, keys, arrows, the held item) the HUD is redrawn once after the write; hudRefreshed says whether it was, '
    + 'and it is false outside normal play.',
  destructive: true,
  args: {
    space: { type: 'string', label: 'memory space', options: SPACE_OPTIONS },
    address: { type: 'string', label: 'offset in the space, decimal or 0x hex' },
    value: { type: 'string', label: 'value to write, decimal or 0x hex', optional: true },
    width: { type: 'number', label: 'bytes of value, 1 by default', optional: true, options: WIDTH_OPTIONS },
    bytes: { type: 'string', label: 'bytes to write as hex pairs, in place of value', optional: true },
  },
  run: (args) => withMemoryTarget(args, (core, { space, address }) => {
    const wanted = bytesOf(toolArg.text(args.bytes), toolArg.number(args.value), toolArg.number(args.width) ?? 1);
    if (typeof wanted === 'string') return { ok: false, error: wanted };
    const before = hexBytes.format(devMemory.readRange(core, space, address, wanted.length));
    devMemory.writeRange(core, space, address, wanted);
    const after = hexBytes.format(devMemory.readRange(core, space, address, wanted.length));
    const hudRefreshed = showsOnHud({ space, address }, wanted.length) && devMemory.refreshHud(core);
    return { ok: true, space, address, length: wanted.length, before, after, hudRefreshed };
  }),
});

export { writeMemoryTool };
