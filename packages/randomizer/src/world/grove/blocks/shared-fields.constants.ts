/* @layer shared-game @kind constants */
import { ORIGINAL_PRESET, WAY } from '../../setting-blocks/setting-words.constants';
import type { FieldValues, PickField } from '../../setting-pattern';
import { groveChoice } from './grove-choice';
import { groveText } from './grove-text';

const isOn = ({ way }: FieldValues): boolean => way !== 'original';

const GROVE_WAY: PickField = { kind: 'pick', label: groveText('way'), of: [{ ...WAY.original, label: groveText('way.original') }, groveChoice('way.on')], start: 'original' };

const GROVE_OPENS: PickField = {
  kind: 'pick', label: groveText('opens'), of: [groveChoice('opens.start'), groveChoice('opens.flute'), groveChoice('opens.bird')], start: 'start', shown: isOn,
};

const NO_GROVE_PRESET = { ...ORIGINAL_PRESET, help: groveText('preset.original.help') } as const;

export { GROVE_OPENS, GROVE_WAY, isOn, NO_GROVE_PRESET };
