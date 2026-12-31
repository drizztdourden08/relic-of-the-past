/* @layer bridge-wasm @kind logic */
import type { JoinedState } from './create-joined-bake.type';
import type { JoinedGround } from './joined-ground.type';

const isAllLaid = (now: Pick<JoinedState, 'window' | 'laid'>, { window, parts }: JoinedGround): boolean =>
  window === now.window && parts.length === now.laid.size && parts.every(({ key, ground, version }) => now.laid.get(key)?.ground === ground && now.laid.get(key)?.version === version);

export { isAllLaid };
