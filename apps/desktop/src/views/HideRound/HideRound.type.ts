/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { HudNoticeValues } from '@rotp/hud';
import type { HideGame } from '@rotp/play-modes';
import type { HideStore } from '@app/stores/hide-store';

interface HideRoundLayerProps {
  height: number;
}

interface RoundLinesRequest {
  store: HideStore;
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

interface RoundCardProps {
  game: HideGame;
  me: string;
}

export type { HideRoundLayerProps, RoundCardProps, RoundLine, RoundLinesProps, RoundLinesRequest };
