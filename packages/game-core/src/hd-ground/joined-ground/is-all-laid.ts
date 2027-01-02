/* @layer bridge-wasm @kind logic */
import type { JoinedState } from './create-joined-bake.type';
import type { JoinedGround } from './joined-ground.type';

const isAllLaid = (now: Pick<JoinedState, 'window' | 'laid'>, { window, parts }: JoinedGround): boolean =>
  window === now.window && parts.length === now.laid.size && parts.every(({ key, ground, version, home }) => {
    const known = now.laid.get(key);
    return known?.ground === ground && known.version === version && known.home[0] === home[0] && known.home[1] === home[1];
  });

export { isAllLaid };
