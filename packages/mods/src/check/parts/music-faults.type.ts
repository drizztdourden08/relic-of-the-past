/* @layer packages @kind types */
interface MusicPack { tracks: { trackNum: number; layers?: { files?: string[]; mode?: { kind?: unknown } }[] }[] }

export type { MusicPack };
