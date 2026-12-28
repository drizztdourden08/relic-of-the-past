/* @layer renderer-components @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioArt } from '../behavior/studio-art.type';
import type { StudioModel } from '../behavior/studio-model.type';
import type { StudioPack } from '../SpriteStudio.type';

type EditScreenProps = { model: StudioModel; pack: StudioPack; target: SpriteTargetRecord; game: StudioArt };

export type { EditScreenProps };
