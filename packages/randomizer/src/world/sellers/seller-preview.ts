/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import { SELLER_SETTING_PLACES } from './seller-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { SellerSetting } from './seller.type';

const sellerPreview = (setting: BlockSetting): readonly Text[] =>
  (setting.shared ? [SHARED_PLACE] : SELLER_SETTING_PLACES).map(({ id, label }) => {
    const { says, price, rupees: [from, to] } = settingOfPlace(setting, id) as SellerSetting;
    return msg('randomizer-world:block.sellers.preview', {
      says, price, from, to, get place() { return optionText(label); },
    });
  });

export { sellerPreview };
