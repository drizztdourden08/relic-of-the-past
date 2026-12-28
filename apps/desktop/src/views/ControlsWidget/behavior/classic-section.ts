/* @layer renderer-widgets @kind logic */
import { SNES_BUTTONS } from '@rotp/game-data';
import type { ButtonMapping } from '@rotp/game-data';
import { deviceKeyFor } from '@rotp/input-mapping';
import { mappingIcon } from '@app/input/mapping-icon';
import { KEYBOARD_KEY } from '@app/input-display';
import type { ClassicSectionArgs, ControlSectionData, LiveControl } from '../ControlsWidget.type';

const deviceOf = ({ binding, sourceVid, sourcePid }: ButtonMapping): string =>
  binding.type === 'keyboard' ? KEYBOARD_KEY : deviceKeyFor(sourceVid, sourcePid);

const classicSection = ({ mapping: { profile, devices }, nameOf }: ClassicSectionArgs): ControlSectionData => {
  const mapped = (profile?.mappings ?? []).filter(({ binding }) => binding.type !== 'none');
  const controls = SNES_BUTTONS.flatMap((button) => mapped
    .filter(({ snesButton }) => snesButton === button)
    .map((mapping, index): LiveControl => ({
      id: `${button}:${index}`,
      action: button,
      label: nameOf(button),
      binding: mapping.binding,
      icon: mappingIcon(mapping, mapping.binding, devices) ?? mapping.icon,
      device: deviceOf(mapping),
    })));
  return { id: 'classic', title: null, controls };
};

export { classicSection };
