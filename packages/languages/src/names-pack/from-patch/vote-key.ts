/* @layer shared-storage @kind logic */
import type { NameSighting } from './from-patch.type';

const voteKey = ({ key, form }: Pick<NameSighting, 'key' | 'form'>): string => `${key}\n${form}`;

export { voteKey };
