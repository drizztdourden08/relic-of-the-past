/* @layer renderer-lib @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { BxelLink, BxelReturn, BxelSprite } from '@rotp/packs';
import type { StudioPack, StudioReplacement } from '@app/stores/sprite-studio-store';

type StudioBxelSent = { pictures: number; animations: number; palettes: number };

type StudioBxelFollow = { packId: string; targetId: string; sent: StudioBxelSent; returned: BxelReturn | null };

type StudioBxelHost = {
  follow: StudioBxelFollow | null;
  open: (pack: StudioPack, targetId: string) => void;
  stopFollowing: () => void;
  takeBack: () => void;
};

type StudioBxelParams = { romFile: string; packs: readonly StudioPack[]; savePack: (pack: StudioPack) => Promise<void> };

type BxelSession = {
  folder: string;
  packId: string;
  target: SpriteTargetRecord;
  link: BxelLink;
  sprite: BxelSprite;
  before: StudioReplacement | undefined;
  touched: ReadonlySet<string>;
  returned: BxelReturn | null;
};

export type { BxelSession, StudioBxelFollow, StudioBxelHost, StudioBxelParams, StudioBxelSent };
