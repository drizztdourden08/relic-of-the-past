/* @layer renderer-components @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioBxelFollow, StudioBxelHost } from '../SpriteStudio.type';

type BxelNoticeProps = { target: SpriteTargetRecord; follow: StudioBxelFollow; bxel: StudioBxelHost };

export type { BxelNoticeProps };
