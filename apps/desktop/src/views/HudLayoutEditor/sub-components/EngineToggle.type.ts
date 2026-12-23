/* @layer renderer-components @kind types */
import type { IconifyIcon as IconifyIconData } from '@iconify/types';
import type { Message } from '@drizztdourden08/brock-core/i18n';

type LayoutEngine = 'flex' | 'grid' | 'ring';

interface EngineOption { value: LayoutEngine; icon: IconifyIconData; label: Message }

interface EngineToggleProps {
  value: LayoutEngine;
  onChange: (next: LayoutEngine) => void;
}

export type { EngineOption, EngineToggleProps, LayoutEngine };
