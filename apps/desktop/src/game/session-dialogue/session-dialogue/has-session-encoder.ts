/* @layer bridge-wasm @kind logic */
import { kLanguages } from '@rotp/asset-extraction';
import { JAPANESE_CODE } from './session-dialogue.constants';

const hasSessionEncoder = (code: string): boolean => code === JAPANESE_CODE || kLanguages[code] !== undefined;

export { hasSessionEncoder };
