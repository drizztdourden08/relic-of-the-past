/* @layer bridge-wasm @kind types */
import type { SharePresetId } from '@rotp/play-together';

interface OpenTogether {
  server: string;
  password: string;
  name: string;
  title: string;
  share: SharePresetId;
}

export type { OpenTogether };
