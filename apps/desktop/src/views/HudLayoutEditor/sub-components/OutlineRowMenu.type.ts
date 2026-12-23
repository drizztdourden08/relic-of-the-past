/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { NodeMarks } from '@app/hud-layout-editing/node-marks';
import type { HudLayout } from '@rotp/hud';
import type { OutlineMenuActions } from './OutlineMenuHost.type';

interface OutlineRowMenuProps {
  doc: HudLayout;
  id: string;
  anchorRef: RefObject<HTMLElement | null>;
  marks: NodeMarks;
  actions: OutlineMenuActions;
  onClose: () => void;
}

export type { OutlineRowMenuProps };
