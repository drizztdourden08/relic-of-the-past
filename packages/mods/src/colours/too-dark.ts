/* @layer packages @kind logic */
import type { ModManifest } from '../manifest/mod-manifest.type';
import type { ModProblem } from '../manifest/mod-problem.type';
import { brightnessOf } from './brightness-of';
import { LEAST_BRIGHT } from './brightness-of.constants';

const tooDark = ({ adds: { colours } }: ModManifest): ModProblem | null => {
  const { primary, secondary, tertiary } = colours;
  const dark = Object.entries({ primary, secondary, tertiary }).find(([, hex]) => hex !== undefined && brightnessOf(hex) < LEAST_BRIGHT);
  return dark === undefined ? null : { kind: 'too-dark', detail: `${dark[0]} ${dark[1] ?? ''}` };
};

export { tooDark };
