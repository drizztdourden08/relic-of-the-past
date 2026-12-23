/* @layer bridge-wasm @kind types */
interface ByteWrite { offset: number; before: number; after: number }

type ChangeCause = 'edit' | 'bulk' | 'preset' | 'linked';

type LabelArgs = Readonly<Record<string, string | number>>;

interface ChangeRequest {
  cause: ChangeCause;
  labelKey: string;
  labelArgs?: LabelArgs;
  fieldId?: string;
  writes: ReadonlyArray<Omit<ByteWrite, 'before'>>;
}

interface SaveChange {
  id: number;
  cause: ChangeCause;
  labelKey: string;
  labelArgs?: LabelArgs;
  fieldId?: string;
  writes: readonly ByteWrite[];
  linked: readonly ByteWrite[];
}

interface SaveDraft {
  base: Uint8Array;
  block: Uint8Array;
  log: readonly SaveChange[];
  undone: readonly SaveChange[];
}

type SettleLinks = (block: Uint8Array, writes: readonly ByteWrite[]) => readonly ByteWrite[];

interface SaveWarning {
  fieldId: string | null;
  offset: number;
  code: string;
  args?: LabelArgs;
  clear?: ChangeRequest;
}

type WarnBlock = (block: Uint8Array) => readonly SaveWarning[];

export type { ByteWrite, ChangeCause, ChangeRequest, LabelArgs, SaveChange,SaveDraft, SaveWarning, SettleLinks, WarnBlock };
