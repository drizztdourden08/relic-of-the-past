/* @layer renderer-components @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PictureLayout, StudioArt } from './studio-art.type';

type ToolDraft = { art: StudioArt; commit: (art: StudioArt) => void; amend: (art: StudioArt) => void };

type PictureToolsParams = { target: SpriteTargetRecord; layout: PictureLayout; draft: ToolDraft };

export type { PictureToolsParams };
