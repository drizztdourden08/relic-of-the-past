/* @layer renderer-components @kind types */
import type { Audition } from '../../behavior/file-audition';

interface FilePlayerProps {
  audition: Audition;
  loopText?: string;
}

export type { FilePlayerProps };
