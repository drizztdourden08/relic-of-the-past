/* @layer shared-game @kind logic */
import { getCheck } from '@rotp/game-data';
import { locationDisplayName } from '../../world/display-names/location-display-name';
import { POND_RUNG } from '../../world/display-names/location-display-name/location-display-name.constants';
import { isSlotKey } from '../../world/location-key';
import { RIDDLE_NAME, riddleOfLocation } from '../../world/gba';
import { MINIGAME_PLACE_BY_LOCATION } from '../../world/minigames/places';
import { POND_INSTANCES } from '../../world/pond/pond-instances';
import { shopSlotLocationOf } from '../../world/shops/shop-slots';
import { ENGLISH_VOICE, englishName, fillText } from '../receipt-voice';
import { checkText } from './check-text';
import { MINIGAME_NAME_PREFIX, POND_NAME_PREFIX, RIDDLE_NAME_KEY } from './location-text.constants';
import { shownEnglishText } from './shown-english-text';
import type { LocationKey } from '../../world/location-key';
import type { ReceiptVoice } from '../receipt-voice';
import type { NamedVoice } from './location-text.type';

const pondText = (key: LocationKey, { nameOf }: NamedVoice): string => {
  const rung = POND_RUNG.exec(key);
  const pond = POND_INSTANCES.find(({ id }) => id === rung?.[1]);
  return pond === undefined ? key : `${nameOf(`${POND_NAME_PREFIX}${pond.id}`) ?? pond.label} ${rung?.[2] ?? ''}`;
};

const riddleText = (key: LocationKey, { nameOf }: NamedVoice): string | undefined => {
  const riddle = riddleOfLocation(key);
  return riddle === undefined ? undefined : `${nameOf(RIDDLE_NAME_KEY) ?? RIDDLE_NAME} ${riddle}`;
};

const minigameText = (key: LocationKey, voice: NamedVoice): string | undefined => {
  const place = isSlotKey(key) ? MINIGAME_PLACE_BY_LOCATION.get(key) : undefined;
  if (place === undefined) return undefined;
  const { id, label } = place.game;
  return voice.nameOf(`${MINIGAME_NAME_PREFIX}${id}`) ?? label;
};

const shopText = (key: LocationKey, voice: NamedVoice): string | undefined => {
  const purchase = shopSlotLocationOf(key);
  if (purchase === undefined) return undefined;
  const place = checkText(getCheck(purchase.slot.checkId), voice);
  const restock = voice.names.restock[purchase.depthIndex - 1];
  return restock === undefined ? place : fillText(restock, { place });
};

const englishText = (key: LocationKey, voice: ReceiptVoice): string =>
  voice.renamed?.(key) ?? shownEnglishText(key, voice) ?? englishName(locationDisplayName(key));

const namedText = (key: LocationKey, named: NamedVoice): string =>
  shopText(key, named) ?? riddleText(key, named) ?? minigameText(key, named) ?? (isSlotKey(key) ? pondText(key, named) : checkText(getCheck(key), named));

const locationTextOf = (key: LocationKey, voice: ReceiptVoice = ENGLISH_VOICE): string => {
  const { nameOf, ownPlace, texts: { names } } = voice;
  const own = ownPlace?.(key);
  if (own !== undefined) return own;
  return nameOf === undefined || names === undefined ? englishText(key, voice) : namedText(key, { names, nameOf });
};

export { locationTextOf };
