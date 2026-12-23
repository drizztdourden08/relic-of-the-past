/* @layer shared-storage @kind logic */
import { NAMES_FILES } from '@rotp/hub-contracts';
import { namesPackDir } from './names-pack-dir';

const namesPackLicense = (id: string): string => `${namesPackDir(id)}/${NAMES_FILES.license}`;

export { namesPackLicense };
