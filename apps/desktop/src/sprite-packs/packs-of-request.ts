/* @layer renderer-lib @kind logic */
import type { StudioPackageRequest } from './sprite-pack-host.type';

const packsOfRequest = ({ picks }: StudioPackageRequest): string[] => [...new Set(picks.map(({ packId }) => packId))];

export { packsOfRequest };
