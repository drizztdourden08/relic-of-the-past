/* @layer renderer-components @kind types */
import type { PictureHit, PictureLayout, PicturePoint, Placement } from '@rotp/packs';
import type { StudioCells, StudioColors } from '../SpriteStudio.type';

type StudioArt = { cells: StudioCells; rows: StudioColors };

type ArtHistory = { saved: StudioArt; past: StudioArt[]; present: StudioArt; future: StudioArt[] };

type StudioTool = 'pencil' | 'fill' | 'pick' | 'select' | 'mirror' | 'erase';

type PictureMode = 'picture' | 'sheet' | 'side';

type UnderMode = 'none' | 'previous' | 'game';

export type { ArtHistory, PictureHit, PictureLayout, PictureMode, PicturePoint, Placement, StudioArt, StudioTool, UnderMode };
