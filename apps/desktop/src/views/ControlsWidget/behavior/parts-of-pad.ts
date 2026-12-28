/* @layer renderer-widgets @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { DisplayPad } from '@app/input-display';
import { getButtonIconUrl } from '@app/input/button-icons/get-button-icon-url';
import { padGlyphKey, padPartsOf } from '@app/input/pad-art';
import type { PadPart } from '@app/input/pad-art';
import { controlName } from './control-name';

const partsOfPad = ({ look, controls }: DisplayPad, text: (value: Text) => string): PadPart[] => {
  const known = new Map(controls.map((control) => [control.position, control]));
  return padPartsOf({
    look,
    has: (position) => known.has(position),
    glyphOf: (position) => getButtonIconUrl(padGlyphKey(look, position, known.get(position)?.icon ?? '')) ?? '',
    nameOf: (position) => text(controlName(look, position, known.get(position)?.label ?? position)),
  });
};

export { partsOfPad };
