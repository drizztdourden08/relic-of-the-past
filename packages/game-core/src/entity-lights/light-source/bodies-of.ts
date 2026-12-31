/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import type { CoreCast, CoreLightFrame } from '../../shadow-casting';
import type { LightPart } from '../light-parts';
import { isAsked } from '../spot-finding';
import { garnishBodies } from './garnish-bodies';
import { CAST_KINDS } from './light-source.constants';
import type { Body, SourceFrame } from './light-source.type';
import { wholeBodies } from './whole-bodies';

const partsByCast = (parts: readonly LightPart[]): Map<number, LightPart[]> => {
  const found = new Map<number, LightPart[]>();
  for (const part of parts) {
    const own = found.get(part.cast);
    if (own) own.push(part);
    else found.set(part.cast, [part]);
  }
  return found;
};

const groundOf = ({ ground, bottom, height }: CoreCast): number => (ground >= 0 ? ground : bottom + 1 + height);

const isOf = ({ cast, types }: EntityLight, { kind, id }: CoreCast): boolean => cast === CAST_KINDS[kind] && types.includes(id);

const isInside = ({ x, y, size }: LightPart, { width, height }: CoreLightFrame['mask']): boolean => x + size > 0 && y + size > 0 && x < width && y < height;

const figuresOf = (body: Body, { casts, mask }: CoreLightFrame): Body[] => {
  const asked = body.parts.filter((part) => isAsked(body.light.spot, part) && isInside(part, mask));
  return [...partsByCast(asked)].flatMap(([carrier, parts]) => {
    const cast = casts[carrier - 1];
    return cast ? [{ ...body, carrier, parts, ground: groundOf(cast) }] : [];
  });
};

const splitBody = (body: Body, core: CoreLightFrame): Body[] => {
  if (body.light.isPerFigure) return figuresOf(body, core);
  if (!body.light.spot.isSplit) return [body];
  return body.parts.filter((part) => isAsked(body.light.spot, part)).map((part, at) => ({ ...body, key: `${body.key}-${at}`, parts: [part] }));
};

const bodiesOf = ({ core, entities, frame }: SourceFrame): Body[] => {
  const parts = partsByCast(frame.parts);
  const drawn = wholeBodies(core.casts, parts).flatMap(({ cast, at, own }) =>
    entities.list.filter((light) => isOf(light, cast)).map((light) => ({
      key: `${light.cast}-${cast.slot}-${light.id}`, light, slot: cast.slot, carrier: at + 1, ground: groundOf(cast), parts: own,
    })));
  return [...drawn, ...garnishBodies(entities.list, frame, parts.get(0) ?? [])].flatMap((body) => splitBody(body, core));
};

export { bodiesOf };
