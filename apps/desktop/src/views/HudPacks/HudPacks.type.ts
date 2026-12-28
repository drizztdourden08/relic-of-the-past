/* @layer renderer-components @kind types */
import type { GlyphPacks } from '@app/hud-layout-editing/glyph-packs.type';
import type { LayoutActions } from '@app/hud-layout-editing/layout-actions.type';
import type { LayoutDraft } from '@app/hud-layout-editing/layout-draft.type';
import type { LayoutInUse } from '@app/hud-layout-editing/editor-schemes.type';
import type { Jump } from '@app/hud-layout-editing/jump.type';
import type { HudLayout } from '@rotp/hud';
import type { ShipRow } from './behavior/ship-list.type';

interface HudPacksHost {
  layout: HudLayout;
  draft: Pick<LayoutDraft, 'apply' | 'open' | 'layouts' | 'refreshLayouts'>;
  glyphs: Pick<GlyphPacks, 'refresh'>;
  inUse: Pick<LayoutInUse, 'layoutId' | 'choose'>;
  jump: Jump;
  actions: Pick<LayoutActions, 'open'>;
}

type HudPacksPanel = 'closed' | 'list' | 'export' | 'checks';

type NeededFact = 'name' | 'author' | 'version';

interface HudPacksProps {
  host: HudPacksHost;
}

interface HudPacksPanelProps extends HudPacksProps {
  onPanel: (panel: HudPacksPanel) => void;
}

interface HudPacksCheckedProps extends HudPacksPanelProps {
  rows: readonly ShipRow[];
}

export type { HudPacksCheckedProps, HudPacksHost, HudPacksPanel, HudPacksPanelProps, HudPacksProps, NeededFact };
