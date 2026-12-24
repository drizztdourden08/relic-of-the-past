/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';

const freeCopyName = (wanted: string, layouts: readonly HudLayout[]): string => {
  const taken = new Set(layouts.map((layout) => layout.name.toLocaleLowerCase()));
  let name = wanted;
  for (let at = 2; taken.has(name.toLocaleLowerCase()); at += 1) name = `${wanted} ${at}`;
  return name;
};

export { freeCopyName };
