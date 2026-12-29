/* @layer shared-hud @kind logic */
import { hudChoiceName } from '../../data/variables';
import { ISSUE } from '../issue-texts';
import { CHOICE_ID } from './validate-menu.constants';
import type { HudMenuChoice } from '../../types/hud-menu';
import type { FieldSite } from '../validate-fields';

const checkChoices = (choices: readonly HudMenuChoice[], { path, ctx: { issues } }: FieldSite): void => {
  const names = choices.map(({ id }) => hudChoiceName(id));
  choices.forEach(({ id }, i) => {
    const at = `${path}[${i}].id`;
    if (!CHOICE_ID.test(id)) issues.push({ path: at, message: ISSUE.choiceName() });
    if (names.indexOf(hudChoiceName(id)) < i) issues.push({ path: at, message: ISSUE.usedTwice(id) });
  });
};

export { checkChoices };
