/* @layer shared-game @kind logic */
import { itemNameText } from '../../display-names/item-name-text';
import type { ProgressiveFamilyDef } from '../progressive.type';

const progressiveFamilyName = (family: ProgressiveFamilyDef): string => itemNameText(family.poolItem);

export { progressiveFamilyName };
