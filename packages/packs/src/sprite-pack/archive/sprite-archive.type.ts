/* @layer shared-storage @kind types */
type SpriteArchive = {
  names: readonly string[];
  read: (name: string) => Promise<Uint8Array | null>;
};

export type { SpriteArchive };
