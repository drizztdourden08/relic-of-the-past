/* @layer shared-hud @kind logic */
import { isHudScopeExtra, isHudVariableName } from '../../data/variables';
import { ISSUE } from '../issue-texts';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const PLACEHOLDER = /\{([\w.]+)\}/g;

const checkPlaceholders = (text: string, path: string, issues: Issues, context: ValueContext): void => {
  const { texts, extraNames = [], insideRepeat = false } = context;
  if (!texts) return;
  [...text.matchAll(PLACEHOLDER)].forEach(([, name = '']) => {
    const known = texts.includes(name) || extraNames.includes(name) || isHudVariableName(name);
    if (known || (insideRepeat && isHudScopeExtra(name))) return;
    issues.push({ path, message: ISSUE.noName(name) });
  });
};

export { checkPlaceholders };
