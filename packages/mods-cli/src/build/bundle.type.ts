/* @layer packages @kind types */
interface BundleFacts {
  version: string;
  hudMessages: Readonly<Record<string, string>>;
  refusedSprites: readonly number[];
}

export type { BundleFacts };
