/* @layer bridge-wasm @kind logic */
import { curveShare, stateHolds } from '../entity-state';
import type { Body, SourceFrame } from './light-source.type';
import { isOnPicture } from './is-on-picture';
import { wasShown } from './was-shown';

const mayTell = (body: Body, { core, frame }: SourceFrame): boolean =>
  body.light.inTheDark !== 'shown' || core.room?.isDark !== true || wasShown(frame, body);

const wantOf = (body: Body, source: SourceFrame): number => {
  const { light, slot } = body;
  if (!stateHolds(light, source.frame.memory, slot) || !isOnPicture(source.core.mask, body.parts, body.carrier) || !mayTell(body, source)) return 0;
  return light.share * curveShare(light, source.frame.memory, slot);
};

export { wantOf };
