/* @layer renderer-stores @kind types */
import type { BuildInfo } from '@rotp/build-code';

interface BuildStore {
  info: BuildInfo | null;
}

export type { BuildStore };
