/* @layer renderer-lib @kind types */
import type { InputProfile } from '@rotp/input-mapping';

type ProfileMapping = InputProfile['mappings'][number];

type MappingSource = Pick<ProfileMapping, 'icon' | 'sourceVid' | 'sourcePid'>;

export type { MappingSource, ProfileMapping };
