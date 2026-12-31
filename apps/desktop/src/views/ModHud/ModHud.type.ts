/* @layer renderer-components @kind types */
import type { HudPiece } from '@rotp/hud';
import type { ModHudValues } from '@rotp/mods';
import type { HudViewport } from '@app/views/HudLayoutView/HudLayoutView.type';

interface ModPiece {
  modId: string;
  piece: HudPiece;
}

interface ModHudPictureProps {
  pieces: readonly ModPiece[];
  values: Readonly<Record<string, ModHudValues>>;
}

interface ModPiecesProps {
  pieces: readonly HudPiece[];
  values: ModHudValues;
  viewport: Pick<HudViewport, 'scale' | 'view'>;
}

export type { ModHudPictureProps, ModPiece, ModPiecesProps };
