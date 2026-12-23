/* @layer shared-storage @kind logic */
import { NAMES_FILES } from '@rotp/hub-contracts';
import { namesPackDir } from './names-pack-dir';

const namesPackFile = (id: string): string => `${namesPackDir(id)}/${NAMES_FILES.names}`;

export { namesPackFile };
