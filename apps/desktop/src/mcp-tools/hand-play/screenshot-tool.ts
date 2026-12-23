/* @layer renderer-app @kind logic */
import { defineMcpTool } from '@drizztdourden08/brock-mcp';
import { requireHostApi } from '@drizztdourden08/brock-react';
import { captureGameFrameBlob } from '@rotp/game-core';
import { runDevTool } from '../dev-tools/run-dev-tool';
import { toolArg } from '../dev-tools/tool-arg';
import { MCP_TOOL_NAMES } from '../mcp-tools.constants';
import { openReport } from './open-report';

const DEFAULT_NAME = 'rotp-shot';
const NAME_SHAPE = /^[a-z0-9][a-z0-9_-]{0,63}$/i;
const BASE64_CHUNK = 0x8000;
const PNG = 'image/png';

const toBase64 = async (blob: Blob): Promise<string> => {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let text = '';
  for (let at = 0; at < bytes.length; at += BASE64_CHUNK) {
    text += String.fromCharCode(...bytes.subarray(at, at + BASE64_CHUNK));
  }
  return btoa(text);
};

const savedPath = async (name: string): Promise<string | null> => {
  try {
    return await requireHostApi().takeScreenshot(name);
  } catch {
    return null;
  }
};

const screenshotTool = defineMcpTool({
  name: MCP_TOOL_NAMES.screenshot,
  description: 'Takes a live picture of the game while the window stays hidden and unfocused. The game frame, as drawn '
    + 'on the game canvas with its filters, comes back as a PNG image in the reply, and the whole app window is saved '
    + 'as <name>.png under Data/screenshots of the user data of this instance; path is that file. inline says whether '
    + 'the image is in the reply: when the canvas gave no frame, read the file at path. The built-in screenshot tool of '
    + 'the bridge returns the whole window instead, with its widgets.',
  readOnly: true,
  args: {
    name: { type: 'string', label: `file name without extension, ${DEFAULT_NAME} by default`, optional: true },
  },
  run: async (args) => {
    const images: { data: string; mimeType: string }[] = [];
    const reply = await runDevTool(async (core) => {
      openReport(core);
      const name = toolArg.text(args.name) ?? DEFAULT_NAME;
      if (!NAME_SHAPE.test(name)) return { ok: false, error: 'name is letters, digits, - and _, at most 64' };
      const blob = await captureGameFrameBlob();
      const path = await savedPath(name);
      if (blob) images.push({ data: await toBase64(blob), mimeType: blob.type === '' ? PNG : blob.type });
      return blob === null && path === null
        ? { ok: false, error: 'the canvas gave no frame and the window capture failed: check that the game is drawing' }
        : { ok: true, path, inline: blob !== null };
    });
    return images.length > 0 ? { ...reply, images } : reply;
  },
});

export { screenshotTool };
