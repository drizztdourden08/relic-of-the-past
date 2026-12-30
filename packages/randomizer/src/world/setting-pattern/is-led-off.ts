/* @layer shared-game @kind logic */
import type { BlockSetting, SettingBlock } from './setting-block.type';

const isLedOff = ({ lead }: Pick<SettingBlock, 'lead'>, { common }: BlockSetting): boolean =>
  lead !== undefined && common[lead] === false;

export { isLedOff };
