/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { devMemory } from '@rotp/game-core';
import {
  HIGH_BYTE_SHIFT, MAX_READ_BYTES, SPACE_OPTIONS, WORD_BYTES,
} from './dev-tools/dev-tools.constants';
import { hexBytes } from './dev-tools/hex-bytes';
import { memoryTarget } from './dev-tools/memory-target';
import { runDevTool } from './dev-tools/run-dev-tool';
import { toolArg } from './dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from './mcp-tools.constants';

const readMemoryTool = defineMcpTool({
  name: MCP_TOOL_NAMES.readMemory,
  description: 'Reads bytes of the game\'s memory. space is ram (work RAM, 0x00000 to 0x1FFFF) or save (the save block of '
    + 'the file in play, 0x000 to 0x4FF). address is an offset in that space, decimal or 0x hex. The reply holds the bytes '
    + 'as hex text and as numbers, the first byte as u8 and, from two bytes up, the first little-endian word as u16.',
  readOnly: true,
  args: {
    space: { type: 'string', label: 'memory space', options: SPACE_OPTIONS },
    address: { type: 'string', label: 'offset in the space, decimal or 0x hex' },
    length: { type: 'number', label: 'bytes to read, 1 by default', optional: true, min: 1, max: MAX_READ_BYTES },
  },
  run: (args) => runDevTool((core) => {
    const target = memoryTarget(args);
    if ('error' in target) return { ok: false, error: target.error };
    const { space, address } = target;
    const bytes = Array.from(devMemory.readRange(core, space, address, toolArg.number(args.length) ?? 1));
    const [low = 0, high] = bytes;
    return {
      ok: true,
      space,
      address,
      length: bytes.length,
      hex: hexBytes.format(bytes),
      bytes,
      u8: low,
      u16: bytes.length >= WORD_BYTES && high !== undefined ? low | (high << HIGH_BYTE_SHIFT) : null,
    };
  }),
});

export { readMemoryTool };
