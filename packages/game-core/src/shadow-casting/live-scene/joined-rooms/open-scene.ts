/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../../height-scene';
import type { KeptRoom } from './joined-rooms.type';
import { openWays } from './open-ways';
import { withOpenWays } from './with-open-ways';

const openScene = ({ seen: { room }, keeper: { state, opened } }: KeptRoom): LightScene | null => {
  if (!state.scene) return null;
  const ways = openWays(room.kinds()), mark = ways.map(({ cells }) => `${String(cells[0])} ${String(cells.length)}`).join();
  if (opened.from !== state.scene || opened.mark !== mark) Object.assign(opened, { from: state.scene, mark, scene: withOpenWays(state.scene, ways) });
  return opened.scene;
};

export { openScene };
