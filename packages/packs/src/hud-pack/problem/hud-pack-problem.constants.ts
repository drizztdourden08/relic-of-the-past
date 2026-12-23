/* @layer shared-storage @kind constants */
import type { HudPackProblem } from './hud-pack-problem.type';

const PROBLEM_TEXT: Record<HudPackProblem, string> = {
  'too-large': 'This HUD pack is too large.',
  'not-a-pack': 'That file is not a HUD pack.',
  damaged: 'This HUD pack could not be opened. The file may be incomplete or damaged.',
  newer: 'This HUD pack was made with a newer version of the app. Update the app to use it.',
  'bad-manifest': 'The description file of this HUD pack is missing or not valid.',
  'bad-file': 'This HUD pack holds a file that does not belong in it.',
  'bad-picture': 'This HUD pack holds a picture that is not a PNG, JPEG, GIF or WebP file.',
  unsafe: 'This HUD pack holds an address or a name that is not allowed.',
  'bad-layout': 'The layout of this HUD pack is not valid.',
  'notices-missing': 'This HUD pack has no notices of its own.',
  missing: 'This HUD pack was not found.',
};

export { PROBLEM_TEXT };
