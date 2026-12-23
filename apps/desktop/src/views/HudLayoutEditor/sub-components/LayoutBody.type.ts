/* @layer renderer-components @kind types */
import type { HudFlexContainer, HudGridContainer } from '@rotp/hud';
import type { LayoutSectionProps } from './LayoutSection.type';

interface FlexBodyProps extends Pick<LayoutSectionProps, 'onDrop'> {
  container: HudFlexContainer;
  onPatch: (patch: Partial<HudFlexContainer>) => void;
}

interface GridBodyProps {
  container: HudGridContainer;
  onPatch: (patch: Partial<HudGridContainer>) => void;
}

export type { FlexBodyProps, GridBodyProps };
