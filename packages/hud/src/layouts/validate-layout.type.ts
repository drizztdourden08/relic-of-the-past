/* @layer shared-hud @kind types */
import type { ReflowWarning } from './validate-motion-warnings';
import type { HudContainer } from '../types/hud-node';
import type { Issues } from './validate-box';
import type { HudClusterReveal, HudLayout } from '../types/hud-layout';

interface ValidationResult {
  doc: HudLayout | null;
  errors: string[];
  warnings: ReflowWarning[];
}

interface LayoutHeader {
  id: string;
  name: string;
  reveal: HudClusterReveal | undefined;
}

interface LayoutRoots extends Pick<HudLayout, 'notices' | 'streamer'> {
  screen: HudContainer | null;
}

interface RootRules {
  path: string;
  locked: readonly string[];
  box: string;
  issues: Issues;
  seen: Set<string>;
}

export type { LayoutHeader, LayoutRoots, RootRules, ValidationResult };
