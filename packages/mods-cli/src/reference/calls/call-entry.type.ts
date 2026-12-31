/* @layer packages @kind types */
interface CallEntry {
  signature: string;
  about: string;
}

type CallEntries = Readonly<Record<string, CallEntry>>;

export type { CallEntries, CallEntry };
