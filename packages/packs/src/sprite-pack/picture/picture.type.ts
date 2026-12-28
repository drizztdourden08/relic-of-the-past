/* @layer shared-storage @kind types */
type Placement = { cell: string; x: number; y: number; flipX: boolean; flipY: boolean };

type PictureLayout = { left: number; top: number; width: number; height: number; placements: Placement[] };

type PicturePoint = { x: number; y: number };

type PictureHit = { cell: string; index: number };

export type { PictureHit, PictureLayout, PicturePoint, Placement };
