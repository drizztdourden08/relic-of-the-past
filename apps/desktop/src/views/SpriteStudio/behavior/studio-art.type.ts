/* @layer renderer-components @kind types */
import type { StudioCells, StudioColors } from '../SpriteStudio.type';

type StudioArt = { cells: StudioCells; rows: StudioColors };

type Placement = { cell: string; x: number; y: number; flipX: boolean; flipY: boolean };

type PictureLayout = { width: number; height: number; placements: Placement[] };

type PictureHit = { cell: string; index: number };

type PicturePoint = { x: number; y: number };

type ArtHistory = { past: StudioArt[]; present: StudioArt; future: StudioArt[] };

type StudioTool = 'pencil' | 'fill' | 'pick' | 'select' | 'mirror' | 'erase';

type PictureMode = 'picture' | 'sheet' | 'side';

type UnderMode = 'none' | 'previous' | 'game';

export type { ArtHistory, PictureHit, PictureLayout, PictureMode, PicturePoint, Placement, StudioArt, StudioTool, UnderMode };
