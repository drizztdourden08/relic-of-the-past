/* @layer packages @kind types */
interface FieldRow {
  path: string;
  type: string;
  isNeeded: boolean;
  initial: string | null;
  limits: readonly string[];
  only: string | null;
}

interface FieldEntry {
  about: string;
  allowed?: string;
}

export type { FieldEntry, FieldRow };
