/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudBoxStyle, HudTableName } from '@rotp/hud';

interface StyleGroupProps {
  style: HudBoxStyle;
  setStyle: (patch: HudBoxStyle) => void;
  open: boolean;
  onToggle: () => void;
  onEnable: (on: boolean, patch: HudBoxStyle) => void;
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

type StyleArtPart = 'picture' | 'texture';

interface StyleArtGroupProps extends StyleGroupProps { part: StyleArtPart }

type StyleArtKinds = {
  readonly [P in StyleArtPart]: { table: HudTableName; title: MessageKey; first: NonNullable<HudBoxStyle[P]> };
};

export type { StyleArtGroupProps, StyleArtKinds, StyleGroupProps };
