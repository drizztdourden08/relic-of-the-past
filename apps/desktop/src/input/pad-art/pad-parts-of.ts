/* @layer renderer-lib @kind logic */
import type { PadPart, PadPartsArgs } from './pad-art.type';
import { PAD_SHAPES } from './pad-shapes.constants';
import { PART_DEFS, PATH_KINDS } from './part-defs.constants';
import { spotOf } from './spot-of';

const padPartsOf = ({ look, has, glyphOf, nameOf }: PadPartsArgs): PadPart[] => {
  const shape = PAD_SHAPES[look];
  return PART_DEFS
    .filter(({ anchor, position }) => has(position) && spotOf({ part: { anchor }, shape }) !== null)
    .map(({ anchor, kind, position }) => ({
      anchor,
      kind,
      glyph: PATH_KINDS.has(kind) ? '' : glyphOf(position),
      label: nameOf(position),
      ...shape.tweaks?.[anchor],
    }));
};

export { padPartsOf };
