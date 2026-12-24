/* @layer shared-game @kind logic */
import { namedText } from '../options/named-text';
import type { PondInstance } from './pond-instance.type';

const pondNameText = (pond: PondInstance): string => namedText(`randomizer:pond.name.${pond.id}`, pond.label);

export { pondNameText };
