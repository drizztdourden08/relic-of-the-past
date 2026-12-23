/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { devMemory } from '@rotp/game-core';
import { BYTE_MAX, SPACE_OPTIONS, WORD_MAX } from './dev-tools/dev-tools.constants';
import { hexBytes } from './dev-tools/hex-bytes';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const WORD_WIDTH = 2;
const HIGH_BYTE_SHIFT = 8;

const WIDTH_OPTIONS = [
  { value: 1, label: 'one byte' },
  { value: 2, label: 'a little-endian word' },
] as const;

/** The bytes a call asks to write: a hex run, or one value of one or two bytes. */
const bytesOf = (bytesText: string | undefined, value: number | undefined, width: number): number[] | string => {
  if (bytesText !== undefined) return hexBytes.parse(bytesText) ?? 'bytes is hex pairs such as "0a ff 12"';
  if (value === undefined) return 'pass value (a number, decimal or 0x hex) or bytes (hex pairs)';
  const max = width === WORD_WIDTH ? WORD_MAX : BYTE_MAX;
  if (value < 0 || value > max) return `value must be 0 to 0x${max.toString(16)} for width ${width}`;
  return width === WORD_WIDTH ? [value & BYTE_MAX, value >> HIGH_BYTE_SHIFT] : [value];
};

const writeMemoryTool = defineMcpTool({
  name: MCP_TOOL_NAMES.writeMemory,
  description: 'Writes bytes of the game\'s memory, with no linked effect: a status with a rule of its own goes through '
    + 'rotp_status_set. space is ram or save, address an offset in it (decimal or 0x hex). Pass value with width 1 or 2, '
    + 'or bytes as hex pairs. A range outside the space is refused and nothing is written. The reply holds the bytes '
    + 'before and after, read back from the core.',
  destructive: true,
  args: {
    space: { type: 'string', label: 'memory space', options: SPACE_OPTIONS },
    address: { type: 'string', label: 'offset in the space, decimal or 0x hex' },
    value: { type: 'string', label: 'value to write, decimal or 0x hex', optional: true },
    width: { type: 'number', label: 'bytes of value, 1 by default', optional: true, options: WIDTH_OPTIONS },
    bytes: { type: 'string', label: 'bytes to write as hex pairs, in place of value', optional: true },
  },
  run: (args) => runDevTool((core) => {
    const space = toolArg.word(args.space, SPACE_OPTIONS);
    const address = toolArg.number(args.address);
    if (space === undefined) return { ok: false, error: 'space is ram or save' };
    if (address === undefined) return { ok: false, error: 'address is a number, decimal or 0x hex, such as 0x10' };
    const wanted = bytesOf(toolArg.text(args.bytes), toolArg.number(args.value), toolArg.number(args.width) ?? 1);
    if (typeof wanted === 'string') return { ok: false, error: wanted };
    const before = hexBytes.format(devMemory.readRange(core, space, address, wanted.length));
    devMemory.writeRange(core, space, address, wanted);
    const after = hexBytes.format(devMemory.readRange(core, space, address, wanted.length));
    return { ok: true, space, address, length: wanted.length, before, after };
  }),
});

export { writeMemoryTool };
