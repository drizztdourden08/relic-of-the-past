/* @layer bridge-wasm @kind store */
import type { ModSprites } from './sprite-packs.type';

const modSpritesShown: { current: ModSprites } = { current: { people: [], items: [], key: '' } };

export { modSpritesShown };
