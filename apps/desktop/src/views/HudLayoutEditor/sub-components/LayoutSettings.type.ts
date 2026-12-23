/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { IconName } from '@drizztdourden08/tessera/primitives';
import type { Value } from '@rotp/hud';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { EngineToggleProps } from './EngineToggle.type';

type GapAxis = 'x' | 'y';

interface GapCell {
  axis: GapAxis;
  cap: string;
  capIcon?: IconName;
  label: Text;
  value: Value;
}

interface OverlaySide {
  guide: string;
  onGuide: (color: string) => void;
  overlayOn: boolean;
  onToggleOverlay: () => void;
}

interface LayoutSettingsProps {
  engine: EngineToggleProps['value'];
  onSetEngine: EngineToggleProps['onChange'];
  overlay: OverlaySide;
  gap: readonly GapCell[];
  onGap: (axis: GapAxis, next: Value) => void;
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

interface LayoutSettingsPieceProps { label: string; grow?: boolean; children: ReactNode }

export type { GapAxis, GapCell, LayoutSettingsPieceProps, LayoutSettingsProps };
