/* @layer renderer-components @kind types */
import type { IconifyIcon } from '@iconify/types';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudNode } from '@rotp/hud';

interface MenuPiece { id: string; icon: IconifyIcon; label: MessageKey; hint: MessageKey; make: () => HudNode }

export type { MenuPiece };
