/* @layer bridge-wasm @kind types */
import type { Pose } from '@rotp/play-together';
import type { createNames } from './create-names';
import type { TableKeeper } from './keeper.type';

interface AudienceAsk {
  me: string;
  tables: TableKeeper;
  names: ReturnType<typeof createNames>;
  poses: ReadonlyMap<string, Pose>;
}

export type { AudienceAsk };
