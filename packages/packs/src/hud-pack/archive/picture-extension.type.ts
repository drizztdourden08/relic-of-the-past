/* @layer shared-storage @kind types */
interface PictureMark {
  at: number;
  bytes: readonly number[];
}

interface PictureSignature {
  ext: 'png' | 'jpg' | 'gif' | 'webp';
  marks: readonly PictureMark[];
}

export type { PictureSignature };
