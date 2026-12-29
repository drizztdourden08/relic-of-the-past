/* @layer renderer-other @kind types */
interface DownloadPart {
  bytes: Uint8Array;
  total: number | null;
}

export type { DownloadPart };
