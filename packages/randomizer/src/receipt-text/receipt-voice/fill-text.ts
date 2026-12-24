/* @layer shared-game @kind logic */
import { primary } from '../highlight-markup/primary';
import { TEMPLATE_TOKEN } from './fill-text.constants';

const fillText = (template: string, values: Readonly<Record<string, string>>): string =>
  template.replace(TEMPLATE_TOKEN, (_token, name: string | undefined, marked: string | undefined) =>
    (name === undefined ? primary(marked ?? '') : values[name] ?? ''));

export { fillText };
