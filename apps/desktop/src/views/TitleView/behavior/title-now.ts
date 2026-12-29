/* @layer renderer-hud @kind logic */
import { wasmGetTitleFrame, wasmGetTitleHidden, wasmGetTitlePalette, wasmGetTitlePoly } from '@rotp/game-core';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import type { FedTitle } from '@app/stores/fed-core-store';

const titleNow = (): FedTitle | null => {
  const { fed } = useFedCoreStore.getState();
  if (fed) return fed.title;
  const frame = wasmGetTitleFrame();
  return frame && { frame, hidden: wasmGetTitleHidden(), poly: wasmGetTitlePoly(), palette: wasmGetTitlePalette() };
};

export { titleNow };
