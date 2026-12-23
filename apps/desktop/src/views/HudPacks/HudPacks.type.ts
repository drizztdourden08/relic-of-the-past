/* @layer renderer-components @kind types */
import type { CurrentRoot } from '@app/hud-layout-editing/layout-roots/layout-roots.type';
import type { GlyphPacks } from '@app/hud-layout-editing/glyph-packs.type';
import type { LayoutActions } from '@app/hud-layout-editing/layout-actions.type';
import type { LayoutDraft } from '@app/hud-layout-editing/layout-draft.type';
import type { LayoutInUse } from '@app/hud-layout-editing/editor-schemes.type';
import type { HudLayout } from '@rotp/hud';

interface HudPacksHost {
  layout: HudLayout;
  draft: Pick<LayoutDraft, 'apply' | 'open' | 'layouts' | 'refreshLayouts'>;
  glyphs: Pick<GlyphPacks, 'refresh'>;
  inUse: Pick<LayoutInUse, 'layoutId' | 'choose'>;
  root: Pick<CurrentRoot, 'open'>;
  actions: Pick<LayoutActions, 'open'>;
}

type HudPacksPanel = 'closed' | 'list' | 'export';

interface HudPacksProps {
  host: HudPacksHost;
}

interface HudPacksPanelProps extends HudPacksProps {
  onPanel: (panel: HudPacksPanel) => void;
}

export type { HudPacksHost, HudPacksPanel, HudPacksPanelProps, HudPacksProps };
