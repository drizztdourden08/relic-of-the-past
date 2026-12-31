/* @layer packages @kind logic */
import { isHudVariableName } from '@rotp/hud';
import type { ModManifest } from '../manifest/mod-manifest.type';
import type { ModProblem } from '../manifest/mod-problem.type';

const wrongValue = ({ adds }: ModManifest): ModProblem | null => {
  const taken = Object.keys(adds.values).find(isHudVariableName);
  return taken === undefined ? null : { kind: 'bad-field', field: 'adds.values', detail: taken };
};

export { wrongValue };
