/* @layer renderer-components @kind logic */
import type { VirtualGridTileProps } from '@drizztdourden08/tessera/composites';
import { CELL_CLASS, FLAG_ON, ROW_LABEL_CLASS } from '../HexGrid.constants';
import type { HexLook, HexTile } from '../HexGrid.type';


const flag = (name: string, on: boolean): Record<string, string> => (on ? { [name]: FLAG_ON } : {});

/** The class and the data attributes of a tile: its tint and whether it is changed, picked, faint, flagged or locked. */
const tileLook = ({ offset }: HexTile, look: HexLook): VirtualGridTileProps => {
  if (offset === null) return { className: ROW_LABEL_CLASS };
  const { bytes, base, tintOf, dimmed, locked, marked, selected } = look;
  const tint = tintOf?.(offset) ?? null;
  return {
    className: CELL_CLASS,
    data: {
      ...(tint === null ? {} : { tint }),
      ...flag('changed', base !== undefined && base[offset] !== bytes[offset]),
      ...flag('picked', selected === offset),
      ...flag('dim', dimmed?.(offset) ?? false),
      ...flag('marked', marked?.has(offset) ?? false),
      ...flag('locked', locked?.(offset) ?? false),
    },
  };
};

export { tileLook };
