/* @layer renderer-components @kind logic */
import type { BlockSetting, SettingBlock, SettingFields } from '@rotp/randomizer';

const followingFields = ({ common, lead, commonIdle }: SettingBlock, setting: BlockSetting): SettingFields | undefined => {
  if (common === undefined || commonIdle?.(setting) === true) return undefined;
  const following = Object.entries(common).filter(([id]) => id !== lead);
  return following.length === 0 ? undefined : Object.fromEntries(following);
};

export { followingFields };
