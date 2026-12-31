/* @layer packages @kind types */
interface Kind {
  name: string;
  about: string;
  text: string;
  files: ReadonlyMap<string, string>;
}

export type { Kind };
