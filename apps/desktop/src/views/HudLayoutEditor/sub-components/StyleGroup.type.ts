/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudBoxStyle, HudTableName } from '@rotp/hud';
import type { FieldBag } from '@app/hud-layout-editing/field-values';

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

interface StyleArtKind {
  table: HudTableName;
  title: MessageKey;
  first: HudBoxStyle;
  none: HudBoxStyle;
  patched: (style: HudBoxStyle, patch: FieldBag) => HudBoxStyle;
}

type StyleArtKinds = Readonly<Record<StyleArtPart, StyleArtKind>>;

export type { StyleArtGroupProps, StyleArtKinds, StyleGroupProps };
