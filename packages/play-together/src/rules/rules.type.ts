/* @layer shared-together @kind types */
import type { ShareRules } from '../progress/progress.type';

type SharePresetId = 'everything' | 'items' | 'see';

type SharePreset = ShareRules;

export type { SharePreset, SharePresetId };
