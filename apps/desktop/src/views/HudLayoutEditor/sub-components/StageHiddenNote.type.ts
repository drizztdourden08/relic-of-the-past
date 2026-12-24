/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { HudLayout } from '@rotp/hud';
import type { HiddenPart } from '@app/hud-layout-editing/hidden-part';

interface StageHiddenNoteProps {
  part: HiddenPart;
  layout: HudLayout;
  children: ReactNode;
}

export type { StageHiddenNoteProps };
