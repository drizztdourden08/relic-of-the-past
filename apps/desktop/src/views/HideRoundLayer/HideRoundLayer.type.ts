/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { HudNoticeValues } from '@rotp/hud';
import type { HideGame } from '@rotp/play-modes';
import type { HideStore } from '@app/stores/hide-store';

interface HideRoundLayerProps {
  height: number;
}

interface RoundLinesRequest {
  store: Pick<HideStore, 'clues' | 'warmth' | 'fault' | 'putBack' | 'close'>;
  game: HideGame;
  me: string;
  t: I18n['t'];
}

interface RoundLine {
  id: string;
  values: HudNoticeValues;
}

interface RoundLinesProps {
  lines: readonly RoundLine[];
  height: number;
}

interface RoundPictureProps {
  game: HideGame;
  isHider: boolean;
  height: number;
}

interface PlayedRound {
  me: string;
  game: HideGame;
  isHider: boolean;
}

export type { HideRoundLayerProps, PlayedRound, RoundLine, RoundLinesProps, RoundLinesRequest, RoundPictureProps };
