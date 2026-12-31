/* @layer renderer-app @kind types */
interface ThingsOfMod<T> {
  id: string;
  version: string;
  things: Readonly<Record<string, T>>;
}

interface NumberedThings<T> {
  placed: readonly { id: string; name: string; entry: T; key: string; number: number }[];
  numbers: Readonly<Record<string, Readonly<Record<string, number>>>>;
}

export type { NumberedThings, ThingsOfMod };
