/* @layer renderer-components @kind constants */
import type { LanguageSource } from './profile-language.type';

const SOURCE_RANK: Readonly<Record<LanguageSource, number>> = { rom: 0, hookshop: 1, patch: 2, custom: 3 };

export { SOURCE_RANK };
