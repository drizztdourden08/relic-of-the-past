/* @layer renderer-components @kind types */
import type { Scope } from '../formula-scope';
import type { SectionKey as BoundSectionKey } from '../bound-values';
import type { HudContainer, HudLayout, HudNode, ReflowWarning } from '@rotp/hud';

interface InspectedNode {
  doc: HudLayout;
  drawn: HudLayout;
  node: HudNode;
  scope: Scope;
  reflowWarnings: readonly ReflowWarning[];
}

interface InspectorContext {
  isScreen: boolean;
  otherIds: string[];
  parent: HudContainer | null;
  insideRepeat: boolean;
  instances: readonly Scope[];
  counts: Partial<Record<BoundSectionKey, number>>;
  warnings: ReflowWarning[];
}

export type { InspectedNode, InspectorContext };
