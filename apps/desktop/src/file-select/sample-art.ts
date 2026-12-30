/* @layer renderer-hud @kind logic */
import type { FilePictures } from './file-select.type';
import { SAMPLE_PICTURES } from './sample-files.constants';

const sampleArt = ({ files, fairyUp, fairyDown }: FilePictures): Record<string, string> => ({
  ...Object.fromEntries(SAMPLE_PICTURES.files.map((name, k) => [name, files[k] ?? ''])),
  [SAMPLE_PICTURES.fairyUp]: fairyUp,
  [SAMPLE_PICTURES.fairyDown]: fairyDown,
});

export { sampleArt };
