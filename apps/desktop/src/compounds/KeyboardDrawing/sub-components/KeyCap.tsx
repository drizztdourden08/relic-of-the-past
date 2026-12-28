/* @layer renderer-components @kind component */
import { Shortcut } from '@drizztdourden08/tessera/primitives';
import type { KeyCapProps } from '../KeyboardDrawing.type';

const KeyCap = ({ cap, held }: KeyCapProps) => (
  <Shortcut keys={cap} state={held ? 'pressed' : 'idle'} className="key-cap" data-held={held || undefined} fill />
);

export { KeyCap };
