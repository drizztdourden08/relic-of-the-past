/* @layer renderer-hud @kind logic */
import type { FileSelectFrame } from '@rotp/game-core';
import { BLANK_WORD } from './name-keyboard.constants';

const isNameEmpty = ({ files, named }: FileSelectFrame): boolean => (files[named]?.name ?? []).every((word) => word === BLANK_WORD);

export { isNameEmpty };
