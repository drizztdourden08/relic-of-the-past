/* @layer bridge-wasm @kind types */
interface AreaBits {
  bits: number;
  areas: readonly number[];
}

interface RoomBits {
  room: number;
  bits: number;
}

type FieldValue = readonly [fieldId: string, value: number];

export type { AreaBits, FieldValue, RoomBits };
