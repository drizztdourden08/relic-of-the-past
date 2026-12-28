/* @layer renderer-components @kind types */
import type { SpriteTargetRecord, TargetPose } from '@rotp/game-data';
import type { StudioArt } from './studio-art.type';

type PoseStatus = 'game' | 'edited' | 'done';

type PoseStatusParams = { target: SpriteTargetRecord; pose: TargetPose; draft: StudioArt; saved: StudioArt; game: StudioArt };

export type { PoseStatus, PoseStatusParams };
