/* @layer renderer-lib @kind types */
import type { rotpPlayerFileOf } from '@rotp/randomizer';

type YamlExtras = Pick<Parameters<typeof rotpPlayerFileOf>[0], 'race' | 'isPacked'>;

export type { YamlExtras };
