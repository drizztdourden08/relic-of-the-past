/* @layer packages @kind types */
interface BundleFacts {
  version: string;
  hudMessages: Readonly<Record<string, string>>;
  iconNames: readonly string[];
}

export type { BundleFacts };
