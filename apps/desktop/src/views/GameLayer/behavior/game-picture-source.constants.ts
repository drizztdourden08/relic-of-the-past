/* @layer renderer-components @kind constants */
import { wasmGetViewportInfo, wasmRenderCleanFrame, fulfillFrameCapture } from '../../../game';
import type { GlowSource } from './picture-source.type';

const GAME_GLOW_SOURCE: GlowSource = {
  viewport: wasmGetViewportInfo,
  cleanFrame: wasmRenderCleanFrame,
  isPulled: true,
  drawn: fulfillFrameCapture,
};

export { GAME_GLOW_SOURCE };
