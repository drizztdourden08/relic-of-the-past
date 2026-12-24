/* @layer renderer-components @kind types */
import type { Audition } from '../../behavior/file-audition';

type FilePlayerWords = {
  repeatsFrom: (time: string) => string;
};

interface FilePlayerProps {
  audition: Audition;
  words: FilePlayerWords;
}

export type { FilePlayerProps, FilePlayerWords };
