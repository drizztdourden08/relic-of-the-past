/* @layer packages @kind types */
interface CallEntry {
  signature: string;
  about: string;
}

type CallEntries<Name extends string = string> = Readonly<Record<Name, CallEntry>>;

export type { CallEntries, CallEntry };
