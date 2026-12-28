/* @layer renderer-widgets @kind logic */
import type { ControlSectionData, LiveControl } from '../ControlsWidget.type';

const shownControls = (controls: readonly LiveControl[], device: string | null): LiveControl[] => {
  const deviceFor = (action: string): string | undefined => {
    const devices = controls.filter((control) => control.action === action).map((control) => control.device);
    return devices.find((own) => own === device) ?? devices[0];
  };
  return controls.filter((control) => control.device === deviceFor(control.action));
};

const sectionsForDevice = (sections: readonly ControlSectionData[], device: string | null): ControlSectionData[] =>
  sections.map((section) => ({ ...section, controls: shownControls(section.controls, device) }));

export { sectionsForDevice };
