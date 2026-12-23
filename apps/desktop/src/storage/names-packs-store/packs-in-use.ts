/* @layer renderer-lib @kind logic */
import { listProfiles } from '../profile-store';

const packInUse = async (id: string): Promise<boolean> =>
  (await listProfiles()).some((profile) => profile.namePacks?.includes(id) ?? false);

export { packInUse };
