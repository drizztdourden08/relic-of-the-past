/* @layer renderer-components @kind types */
import type { FieldValue } from '@rotp/randomizer';

interface PlaceFieldEdit {
  place: string;
  field: string;
  value: FieldValue;
}

export type { PlaceFieldEdit };
