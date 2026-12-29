/* @layer renderer-stores @kind types */
import type { SharePresetId } from '@rotp/play-together';

interface TogetherStore {
  share: SharePresetId | null;
}

export type { TogetherStore };
