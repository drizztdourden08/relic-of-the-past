/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudControlsSpec } from '@rotp/hud';
import type { ElementContentProps } from './ContentSection.type';

type ControlsContentProps = ElementContentProps<HudControlsSpec>;

interface ControlGround {
  field: 'faceGround' | 'dpadGround';
  label: MessageKey;
  add: MessageKey;
  remove: MessageKey;
}

export type { ControlGround, ControlsContentProps };
