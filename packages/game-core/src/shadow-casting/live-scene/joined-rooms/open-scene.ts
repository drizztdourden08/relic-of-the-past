/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../../height-scene';
import type { CoreRoom } from '../../core-frame';
import type { RoomKeeper } from './joined-rooms.type';
import { openWays } from './open-ways';
import { withOpenWays } from './with-open-ways';

const openScene = (room: CoreRoom, scene: LightScene | null, opened: RoomKeeper['opened']): LightScene | null => {
  if (!scene) return null;
  const ways = openWays(room), mark = ways.map(({ cells, shutterCells }) => `${String(cells[0])} ${String(cells.length)} ${shutterCells.join()} ${String(cells[1])}`).join();
  if (opened.from !== scene || opened.mark !== mark) Object.assign(opened, { from: scene, mark, scene: withOpenWays(scene, ways) });
  return opened.scene;
};

export { openScene };
