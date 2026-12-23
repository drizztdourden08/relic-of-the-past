/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudContainer, HudLayout } from '@rotp/hud';

type RootPath = readonly (string | number)[];

interface LayoutRoot {
  key: string;
  path: RootPath;
  label: MessageKey;
  name: string;
  node: HudContainer;
}

interface RootSlot {
  path: RootPath;
  label: MessageKey;
}

type LayoutChange = (doc: HudLayout) => HudLayout;

interface CurrentRoot {
  key: string;
  roots: readonly LayoutRoot[];
  doc: HudLayout;
  open: (key: string) => void;
  apply: (change: LayoutChange) => void;
}

export type { CurrentRoot, LayoutChange, LayoutRoot, RootPath, RootSlot };
