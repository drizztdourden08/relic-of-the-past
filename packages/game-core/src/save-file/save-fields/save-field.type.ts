/* @layer bridge-wasm @kind types */
type SaveFieldGroup = 'inventory' | 'equipment' | 'counter' | 'dungeon' | 'progress' | 'world' | 'hook' | 'managed';
type SaveFieldKind = 'u8' | 'u16' | 'flag' | 'choice';

interface SaveFieldChoice { value: number; nameKey: string }

interface SaveField {
  id: string;
  group: SaveFieldGroup;
  kind: SaveFieldKind;
  offset: number;
  mask?: number;
  bits?: boolean;
  wide?: boolean;
  range?: { min: number; max: number };
  choices?: readonly SaveFieldChoice[];
  owner: 'game' | 'hook';
  locked?: boolean;
  nameKey: string;
  nameArgs?: Readonly<Record<string, string | number>>;
  palaceIndex?: number;
}

interface FieldWrite { offset: number; after: number }

type GameFieldSpec = Omit<SaveField, 'owner' | 'kind'> & { kind?: SaveFieldKind };

interface FieldFamilySpec {
  id: string;
  group: SaveFieldGroup;
  owner: 'game' | 'hook';
  nameKey: string;
  base: number;
  count: number;
  bits?: boolean;
  wide?: boolean;
  hexDigits?: number;
}

export type { FieldFamilySpec, FieldWrite, GameFieldSpec, SaveField, SaveFieldChoice, SaveFieldGroup, SaveFieldKind };
