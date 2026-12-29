/* @layer shared-together @kind constants */
import { PLACE } from '../progress/progress.constants';

const LADDER_PLACE = {
  sword: PLACE.sword,
  shield: PLACE.shield,
  glove: PLACE.gloves,
  mail: PLACE.mail,
  bow: PLACE.bow,
  ocarina: PLACE.ocarina,
  magic: PLACE.magicLimit,
} as const;
const MAX_ROOM_ID = 64;

export { LADDER_PLACE, MAX_ROOM_ID };
