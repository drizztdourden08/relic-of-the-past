/* @layer renderer-app @kind types */
import type { GbaEntry } from '@rotp/features';
import type { ControlContext } from '../settings-controls.type';

interface GbaOptionRowProps extends ControlContext {
  entry: GbaEntry;
}

export type { GbaOptionRowProps };
