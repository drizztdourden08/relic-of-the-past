/* @layer shared-together @kind logic */
import type { ShareRules } from '../progress/progress.type';
import type { SharePresetId } from './rules.type';
import { SHARE_PRESETS } from './share-presets.constants';

const presetOf = ({ groups, hasSharedBottles }: ShareRules): SharePresetId | null =>
  (Object.keys(SHARE_PRESETS) as SharePresetId[]).find((id) => {
    const preset = SHARE_PRESETS[id];
    return preset.hasSharedBottles === hasSharedBottles && preset.groups.length === groups.length && preset.groups.every((group) => groups.includes(group));
  }) ?? null;

export { presetOf };
