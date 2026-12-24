/* @layer renderer-hud @kind types */
import type { HudMenuData, HudQuickEvent, HudQuickMenu, HudWordsReader } from '@rotp/hud';

interface QuickMenuProps {
  quick: HudQuickMenu;
}

interface QuickRelay {
  send: (event: HudQuickEvent) => void;
  listen: (listener: ((event: HudQuickEvent) => void) | null) => void;
}

interface QuickSessionProps extends QuickMenuProps {
  relay: QuickRelay;
}

interface QuickEngineInput extends QuickSessionProps {
  data: HudMenuData;
  words: HudWordsReader;
}

export type { QuickEngineInput, QuickMenuProps, QuickRelay, QuickSessionProps };
