/* @layer packages @kind types */
interface Options {
  words: readonly string[];
  values: ReadonlyMap<string, string>;
  flags: ReadonlySet<string>;
}

export type { Options };
