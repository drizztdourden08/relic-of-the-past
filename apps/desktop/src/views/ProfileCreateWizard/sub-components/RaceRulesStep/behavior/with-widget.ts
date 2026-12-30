/* @layer renderer-components @kind logic */
import type { WidgetChange } from '../RaceRulesStep.type';

const withWidget = ({ offered, held, id, isOn }: WidgetChange): string[] =>
  offered.filter((each) => (each === id ? isOn : held.includes(each)));

export { withWidget };
