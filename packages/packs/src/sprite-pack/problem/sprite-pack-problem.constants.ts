/* @layer shared-storage @kind constants */
import type { SpritePackProblem } from './sprite-pack-problem.type';

const SPRITE_PROBLEM_TEXT: Record<SpritePackProblem, string> = {
  'too-large': 'This sprite pack is too large, or it unpacks to more data than a sprite pack may hold.',
  'not-a-pack': 'That file is not a sprite pack.',
  damaged: 'This sprite pack could not be opened. The file may be incomplete or damaged.',
  newer: 'This sprite pack was made with a newer version of the app. Update the app to use it.',
  'bad-manifest': 'The description file of this sprite pack is missing or not valid.',
  'bad-file': 'This sprite pack holds a file that does not belong in it.',
  'bad-picture': 'This sprite pack holds a picture that is not a PNG file of the size a sprite pack may hold.',
  unsafe: 'This sprite pack holds an address or a name that is not allowed.',
  missing: 'This sprite pack was not found.',
};

export { SPRITE_PROBLEM_TEXT };
