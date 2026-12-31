/* @layer hub-core @kind logic */
import { FieldValue } from '@google-cloud/firestore';
import type { HubUser, SiteAccess, SiteId } from '@rotp/hub-contracts';
import { FREE_NAME_TRIES, playerName, publicName } from '../names';
import { collection, now } from './firestore';
import { ACCESS_STATES } from './users-repo.constants';
import type { SignUpProfile, StoredUser, UserSummary } from './users-repo.type';

const users = () => collection('users');

const withDefaults = (stored: StoredUser): HubUser => ({
  ...stored,
  displayName: publicName(stored.id, stored.displayName),
  sites: stored.sites ?? {},
  groupIds: stored.groupIds ?? [],
  roleGroupIds: stored.roleGroupIds ?? [],
});

const isTaken = async (name: string): Promise<boolean> => {
  const snap = await users().where('displayName', '==', name).limit(1).get();
  return !snap.empty;
};

const freePlayerName = async (id: string): Promise<string> => {
  for (let attempt = 0; attempt < FREE_NAME_TRIES; attempt += 1) {
    const name = playerName(id, attempt);
    if (!(await isTaken(name))) return name;
  }
  return playerName(id);
};

const create = async ({ displayName, avatarUrl }: SignUpProfile): Promise<HubUser> => {
  const ref = users().doc();
  const user: HubUser = {
    id: ref.id,
    displayName: displayName === null ? await freePlayerName(ref.id) : publicName(ref.id, displayName),
    avatarUrl,
    sites: {},
    groupIds: [],
    roleGroupIds: [],
    sessionVersion: 1,
    createdAt: now(),
  };
  await ref.set(user);
  return user;
};

const get = async (id: string): Promise<HubUser | null> => {
  const snap = await users().doc(id).get();
  return snap.exists ? withDefaults(snap.data() as StoredUser) : null;
};

const summary = async (id: string): Promise<UserSummary> => {
  const user = await get(id);
  return { userId: id, displayName: user?.displayName ?? 'unknown' };
};

const saveSiteAccess = async (id: string, site: SiteId, access: SiteAccess, roleGroupIds: string[]): Promise<void> => {
  await users().doc(id).update({ [`sites.${site}`]: access, roleGroupIds });
};

const setGroups = async (id: string, groupIds: string[]): Promise<void> => {
  await users().doc(id).update({ groupIds });
};

const bumpSessionVersion = async (id: string): Promise<number> => {
  const user = await get(id);
  const sessionVersion = (user?.sessionVersion ?? 0) + 1;
  await users().doc(id).update({ sessionVersion });
  return sessionVersion;
};

const listForSite = async (site: SiteId): Promise<HubUser[]> => {
  const snap = await users().where(`sites.${site}.state`, 'in', ACCESS_STATES).orderBy('createdAt', 'asc').get();
  return snap.docs.map((doc) => withDefaults(doc.data() as StoredUser));
};

const listAll = async (): Promise<HubUser[]> => {
  const snap = await users().orderBy('createdAt', 'asc').get();
  return snap.docs.map((doc) => withDefaults(doc.data() as StoredUser));
};

const removeGroup = async (groupId: string): Promise<string[]> => {
  const [manual, byRole] = await Promise.all([
    users().where('groupIds', 'array-contains', groupId).get(),
    users().where('roleGroupIds', 'array-contains', groupId).get(),
  ]);
  const ids = Array.from(new Set([...manual.docs, ...byRole.docs].map((doc) => doc.id)));
  const change = { groupIds: FieldValue.arrayRemove(groupId), roleGroupIds: FieldValue.arrayRemove(groupId) };
  await Promise.all(ids.map((id) => users().doc(id).update(change)));
  return ids;
};

const usersRepo = {
  create,
  get,
  summary,
  saveSiteAccess,
  setGroups,
  bumpSessionVersion,
  listForSite,
  listAll,
  removeGroup,
};

export { usersRepo };
