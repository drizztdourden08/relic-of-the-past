/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { fieldValueIs } from '../setting-pattern';
import { KEY_SHOP_CHOICES } from './key-shops.constants';
import type { BlockSetting, FieldValue } from '../setting-pattern';

const spanOf = (value: FieldValue | undefined): string => {
  if (value === undefined || !fieldValueIs.range(value)) return '';
  const [from, to] = value;
  return from === to ? String(from) : `${from}-${to}`;
};

const universalKeyPreview = ({ common }: BlockSetting): readonly Text[] => {
  const { shops } = common;
  const ticked = KEY_SHOP_CHOICES.filter(({ value }) => shops !== undefined && fieldValueIs.list(shops) && shops.includes(value));
  const open = ticked.length === 0 ? KEY_SHOP_CHOICES : ticked;
  return [
    msg('randomizer-world:block.universal-keys.preview.found', { found: spanOf(common['found']) }),
    msg('randomizer-world:block.universal-keys.preview.shops', {
      price: spanOf(common['price']), get shops() { return open.map(({ label }) => optionText(label)).join(', '); },
    }),
  ];
};

export { universalKeyPreview };
