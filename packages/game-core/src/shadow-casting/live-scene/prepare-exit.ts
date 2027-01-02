/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import { joinedScene, windowOver } from '../joined-land';
import type { ExitOrder } from './create-exit-ahead.type';
import type { LiveView, ShadowRenderer } from './live-scene.type';

const prepareExit = (renderer: ShadowRenderer, { center, home, isJoined, order }: ExitOrder, scene: LightScene, { width, height }: LiveView): void => {
  if (!isJoined) renderer.prepareScene(scene);
  else if (center) {
    const [x, y] = center, left = Math.floor(x - width / 2), top = Math.floor(y - height / 2);
    const window = windowOver({ left, top, right: left + width, bottom: top + height }, renderer.quality() === 'low' ? 'near' : 'full', null);
    renderer.prepareOutdoor({ window, scene: joinedScene(window, [{ area: order.area, home, scene }]) });
  }
};

export { prepareExit };
