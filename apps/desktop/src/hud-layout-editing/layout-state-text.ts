/* @layer renderer-components @kind logic */
import { hudPackIdOfLayout } from '@rotp/packs';
import type { HudLayout } from '@rotp/hud';
import type { Translate } from './translate.type';

const layoutStateText = (layout: HudLayout, t: Translate): string => {
  if (hudPackIdOfLayout(layout.id) !== null) return t('hud-editor:titlebar.state.imported');
  return layout.builtIn ? t('hud-editor:titlebar.state.built-in') : t('hud-editor:titlebar.state.saved');
};

export { layoutStateText };
