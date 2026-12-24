/* @layer shared-asset-extraction @kind logic */
import { JAPANESE_DRAWN_CHARS } from './japanese-drawn-chars.constants';

const drawsJapaneseText = (text: string): boolean => [...text].every((char) => JAPANESE_DRAWN_CHARS.has(char));

export { drawsJapaneseText };
