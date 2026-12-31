/* @layer packages @kind types */
interface BundleFacts {
  version: string;
  hudMessages: Readonly<Record<string, string>>;
  iconNames: readonly string[];
  refusedSprites: readonly number[];
}

export type { BundleFacts };
