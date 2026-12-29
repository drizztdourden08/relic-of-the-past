/* @layer renderer-components @kind constants */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { wasmGetViewportInfo, wasmRenderCleanFrame, fulfillFrameCapture } from '../../../game';
import { useShadowEditorStore } from '../../../stores/shadow-editor-store';
import type { GlowSource, ShadowSource } from './picture-source.type';

const GAME_GLOW_SOURCE: GlowSource = {
  viewport: wasmGetViewportInfo,
  cleanFrame: wasmRenderCleanFrame,
  drawn: fulfillFrameCapture,
};

const GAME_SHADOW_SOURCE: ShadowSource = {
  viewport: wasmGetViewportInfo,
  loadProject: async () => requireHostApi().shadowCasting.load(),
  watchProject: (set) => useShadowEditorStore.subscribe((state) => {
    if (state.loaded) set(state.project);
  }),
  isDirty: () => useShadowEditorStore.getState().dirty,
  debugMode: () => useShadowEditorStore.getState().debugMode,
};

export { GAME_GLOW_SOURCE, GAME_SHADOW_SOURCE };
