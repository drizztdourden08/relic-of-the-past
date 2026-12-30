/* @layer shared-hud @kind types */
import type { ReflowWarning } from './validate-motion-warnings';
import type { HudContainer } from '../types/hud-node';
import type { IssueBox, Issues } from './issue-texts';
import type { ValueContext } from './validate-value.type';
import type { HudClusterReveal, HudLayout } from '../types/hud-layout';

interface ValidationResult {
  doc: HudLayout | null;
  errors: Issues;
  warnings: ReflowWarning[];
}

interface LayoutHeader {
  id: string;
  name: string;
  reveal: HudClusterReveal | undefined;
}

interface LayoutRoots extends Pick<HudLayout, 'notices' | 'streamer' | 'menu' | 'quick' | 'files'> {
  screen: HudContainer | null;
}

interface RootRules {
  path: string;
  locked: readonly string[];
  box: IssueBox;
  issues: Issues;
  seen: Set<string>;
  context?: ValueContext;
  menu?: boolean;
}

export type { LayoutHeader, LayoutRoots, RootRules, ValidationResult };
