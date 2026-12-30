/* @layer renderer-components @kind types */
import type { IconifyIcon } from '@iconify/types';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudTableName } from '@rotp/hud';
import type { LayoutChange, RootPath } from '../layout-roots';

type ScreenSlot = 'notices' | 'streamer' | 'menu' | 'quick' | 'files';

interface ScreenKind {
  slot: ScreenSlot;
  key: string;
  label: MessageKey;
  hint: MessageKey;
  icon: IconifyIcon;
}

interface PagePlace {
  path: RootPath;
  list: RootPath;
  index: number;
  count: number;
}

interface ScreenRow {
  key: string;
  depth: number;
  name: string;
  hint?: string;
  icon: IconifyIcon;
  slot?: ScreenSlot;
  page?: PagePlace;
  panel?: number;
}

interface SettingsTarget { table: HudTableName; path: RootPath }

type RunChange = (change: LayoutChange, key: string) => void;

export type { PagePlace, RunChange, ScreenKind, ScreenRow, ScreenSlot, SettingsTarget };
