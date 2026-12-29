/* @layer renderer-components @kind logic */
import type { StageInk } from './light-studio.type';

const stageInk = (element: HTMLElement): StageInk => {
  const look = getComputedStyle(element);
  const color = (name: string): string => look.getPropertyValue(name).trim();
  return { accent: color('--c-primary'), quiet: color('--c-secondary'), warning: color('--c-warning'), text: color('--c-text'), shade: color('--c-bg') };
};

export { stageInk };
