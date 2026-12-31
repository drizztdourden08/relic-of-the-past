/* @layer packages @kind logic */
import type { ModManifest } from './mod-manifest.type';
import type { ModProblem } from './mod-problem.type';

const wrongAction = ({ adds, app }: ModManifest): ModProblem | null => {
  const at = adds.actions.findIndex(({ opens }) => (opens === undefined ? app === undefined : !adds.pages.some(({ id }) => id === opens)));
  return at < 0 ? null : { kind: 'bad-field', field: `adds.actions.${at}.opens`, detail: adds.actions[at]?.opens ?? '' };
};

export { wrongAction };
