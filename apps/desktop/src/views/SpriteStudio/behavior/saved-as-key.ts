/* @layer renderer-components @kind logic */
import type { ExportRow } from './export-rows.type';

const savedAsKey = ({ building, changed, palettes }: ExportRow) => {
  if (building) return 'views-sprite-studio:saved.line' as const;
  if (changed === 0) return 'views-sprite-studio:saved.colors' as const;
  return palettes > 0 ? ('views-sprite-studio:saved.both' as const) : ('views-sprite-studio:saved.png' as const);
};

export { savedAsKey };
