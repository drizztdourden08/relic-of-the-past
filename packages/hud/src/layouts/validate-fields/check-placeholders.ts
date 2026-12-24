/* @layer shared-hud @kind logic */
import { isHudScopeExtra, isHudVariableName } from '../../data/variables';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const PLACEHOLDER = /\{([\w.]+)\}/g;

const checkPlaceholders = (text: string, path: string, issues: Issues, context: ValueContext): void => {
  const { texts, extraNames = [], insideRepeat = false } = context;
  if (!texts) return;
  [...text.matchAll(PLACEHOLDER)].forEach(([, name = '']) => {
    const known = texts.includes(name) || extraNames.includes(name) || isHudVariableName(name);
    if (known || (insideRepeat && isHudScopeExtra(name))) return;
    issues.push(`${path}: nothing is called {${name}} here`);
  });
};

export { checkPlaceholders };
