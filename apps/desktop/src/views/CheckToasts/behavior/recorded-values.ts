/* @layer renderer-components @kind logic */
import type { Message, MessageValues } from '@drizztdourden08/brock-core/i18n';
import { apItemText, apLocationText, gameOfPlayer } from '@app/game/online-names';
import { ITEM_OWNERS, LOCATION_OWNER } from './notice-keys.constants';

const recordedValues = ({ key, values = {} }: Message): MessageValues => {
  const { item, location, [LOCATION_OWNER]: owner } = values;
  const gameOf = (slot: string | undefined): string | undefined => (slot === undefined ? undefined : gameOfPlayer(String(values[slot])));
  return {
    ...values,
    ...(typeof item === 'string' ? { item: apItemText(item, gameOf(ITEM_OWNERS[key])) } : {}),
    ...(typeof location === 'string' ? { location: apLocationText(location, owner === undefined ? undefined : String(owner)) } : {}),
  };
};

export { recordedValues };
