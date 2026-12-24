/* @layer renderer-widgets @kind logic */
import { SNES_BUTTONS } from '@rotp/game-data';
import type { ButtonMapping } from '@rotp/game-data';
import { deviceKeyFor } from '@rotp/input-mapping';
import { mappingIcon } from '@app/input/mapping-icon';
import { KEYBOARD } from '../ControlsWidget.constants';
import type { ClassicSectionArgs, ControlSectionData, LiveControl } from '../ControlsWidget.type';

const deviceOf = ({ binding, sourceVid, sourcePid }: ButtonMapping): string =>
  binding.type === 'keyboard' ? KEYBOARD : deviceKeyFor(sourceVid, sourcePid);

const classicSection = ({ setup, nameOf }: ClassicSectionArgs): ControlSectionData => {
  const { profile, devices } = setup;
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
