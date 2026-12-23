/* @layer shared-storage @kind types */
interface LayoutText {
  key: string;
  value: string;
}

interface LayoutRefs {
  sprites: string[];
  images: string[];
  glyphPacks: string[];
}

export type { LayoutRefs, LayoutText };
