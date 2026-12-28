/* @layer renderer-hooks @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { PondSetting } from '@rotp/randomizer';
import type { PondCharge } from './pond-preview.type';

const pondPreviewNote = (
  setting: PondSetting, count: number, charges: readonly PondCharge[],
): Message => {
  if (setting.mode === 'capacity') return msg('randomizer-rotp:pond-preview.native');
  if (charges.length === 0) return msg('randomizer-rotp:pond-preview.free', { count });
  const rupees = charges.reduce((sum, charge) => sum + charge.rupees, 0);
  const others = charges.filter((charge) => charge.other).length;
  if (others === 0) return msg('randomizer-rotp:pond-preview.rupees', { count, rupees });
  return rupees === 0
    ? msg('randomizer-rotp:pond-preview.demands', { count, others })
    : msg('randomizer-rotp:pond-preview.rupees-demands', { count, rupees, others });
};

export { pondPreviewNote };
