/* @layer renderer-components @kind types */
import type { ModernBindings, ModernSlot } from '@rotp/game-data';

interface EditorScheme {
  id: string;
  name: string;
  deviceType: 'gamepad' | 'keyboard';
  core: ModernBindings['core'];
  slots: readonly ModernSlot[];
  layoutId: string;
}

interface EditorSchemes {
  selected: EditorScheme | null;
  assignLayout: (schemeId: string, layoutId: string) => Promise<void>;
  reassign: (fromLayoutId: string, toLayoutId: string) => Promise<void>;
}

interface LayoutInUse {
  layoutId: string | null;
  schemeName: string | null;
  choose: (layoutId: string) => void;
  afterSave: (saved: string, openedFrom: string | null) => void;
}

export type { EditorScheme, EditorSchemes, LayoutInUse };
