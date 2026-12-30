/* @layer shared-asset-extraction @kind types */
import type { SelectFileTable } from '../screens/screen-payload.type';

interface JapaneseGraphicEntry {
  readonly id: number;
  readonly bytes: Uint8Array;
}

interface JapaneseLayoutSource {
  readonly maps: Readonly<Record<'name' | 'select' | 'copy' | 'erase', Uint8Array>>;
  readonly stripes: Readonly<Record<SelectFileTable, Uint8Array>>;
}

export type { JapaneseGraphicEntry, JapaneseLayoutSource };
