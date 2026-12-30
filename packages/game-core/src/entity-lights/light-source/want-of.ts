/* @layer bridge-wasm @kind logic */
import { curveShare, stateHolds } from '../entity-state';
import type { Body, SourceFrame } from './light-source.type';
import { isSwitchedOn } from './is-switched-on';
import { isOnPicture } from './is-on-picture';
import { wasShown } from './was-shown';

const mayTell = (body: Body, { core, frame }: SourceFrame): boolean => {
  const { light: { cast, inTheDark, noticed }, slot } = body;
  if (core.room?.isDark !== true) return true;
  if (noticed) return stateHolds({ cast, states: noticed }, frame.memory, slot);
  return inTheDark !== 'shown' || wasShown(frame, body);
};

const wantOf = (body: Body, source: SourceFrame): number => {
  const { light, slot } = body, lampShare = light.isCarried ? source.night : 1;
  if (lampShare === 0 || !isSwitchedOn(light) || !stateHolds(light, source.frame.memory, slot)) return 0;
  if (!isOnPicture(source.core.mask, body.parts, body.carrier) || !mayTell(body, source)) return 0;
  return light.share * lampShare * curveShare(light, source.frame.memory, slot);
};

export { wantOf };
