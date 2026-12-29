/* @layer shared-hud @kind logic */
import { CHOICE_PREFIX } from './hud-choice-name.constants';

const hudChoiceName = (id: string): string => `${CHOICE_PREFIX}${id.replaceAll('-', '_')}`;

export { hudChoiceName };
