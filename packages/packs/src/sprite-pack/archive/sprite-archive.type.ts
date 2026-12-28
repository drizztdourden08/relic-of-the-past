/* @layer shared-storage @kind types */
type SpriteArchive = {
  names: readonly string[];
  read: (name: string) => Promise<Uint8Array | null>;
};

type ManifestPictures = { sheets: string[]; previews: string[] };

export type { ManifestPictures, SpriteArchive };
