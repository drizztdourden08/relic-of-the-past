/* @layer store-api @kind logic */
import { FieldValue } from '@google-cloud/firestore';
import type { ItemStatus, StoreItem, StoreKind } from '@rotp/hub-contracts';
import { notFound, db, queryPage } from '@rotp/hub-server';
import { isAwaitingReview } from '../items/item-status';
import { storeCollection } from './collections';
import type { ItemChange, ItemPage, ShelfField, StoredItem } from './items-repo.type';

const items = () => storeCollection('items');

const toItem = (data: unknown): StoreItem => {
  const { awaitingReview: _flag, ...item } = data as StoredItem;
  return item;
};

const withFlag = (item: StoreItem): StoredItem => ({ ...item, awaitingReview: isAwaitingReview(item) });

const ref = (id: string) => items().doc(id);

const newId = (): string => items().doc().id;

const create = async (item: StoreItem): Promise<void> => {
  await ref(item.id).set(withFlag(item));
};

const get = async (id: string): Promise<StoreItem | null> => {
  const snap = await ref(id).get();
  return snap.exists ? toItem(snap.data()) : null;
};

const getMany = async (ids: string[]): Promise<StoreItem[]> => {
  if (ids.length === 0) return [];
  const snaps = await db().getAll(...ids.map(ref));
  return snaps.filter((snap) => snap.exists).map((snap) => toItem(snap.data()));
};

const mutate = (id: string, change: ItemChange): Promise<StoreItem> =>
  db().runTransaction(async (tx) => {
    const snap = await tx.get(ref(id));
    if (!snap.exists) throw notFound('No such item.');
    const item = toItem(snap.data());
    const next = { ...item, ...change(item) };
    tx.set(ref(id), withFlag(next));
    return next;
  });

const setStatus = async (id: string, status: ItemStatus): Promise<void> => {
  await ref(id).update({ status });
};

const setFeatured = async (id: string, featured: StoreItem['featured']): Promise<void> => {
  await ref(id).update({ featured });
};

const setInstalls30d = async (id: string, installs30d: number): Promise<void> => {
  await ref(id).update({ 'stats.installs30d': installs30d });
};

const bumpInstalls = () => ({ 'stats.installs': FieldValue.increment(1) });

const listPublished = async (kinds: readonly StoreKind[], cursor: string | undefined, pageSize: number): Promise<ItemPage> => {
  const query = items().where('status', '==', 'published').where('kind', 'in', kinds);
  return queryPage(query, cursor, pageSize, toItem);
};

const topPublished = async (field: ShelfField, limit: number, kinds: readonly StoreKind[]): Promise<StoreItem[]> => {
  const ordered = items().where('status', '==', 'published').orderBy(field, 'desc').limit(limit);
  const top: StoreItem[] = [];
  let snap = await ordered.get();
  while (snap.docs.length > 0) {
    top.push(...snap.docs.map((doc) => toItem(doc.data())).filter((item) => kinds.includes(item.kind)));
    if (top.length >= limit || snap.docs.length < limit) break;
    snap = await ordered.startAfter(snap.docs[snap.docs.length - 1]).get();
  }
  return top.slice(0, limit);
};

const byAuthor = async (userId: string): Promise<StoreItem[]> => {
  const snap = await items().where('author.userId', '==', userId).orderBy('createdAt', 'desc').get();
  return snap.docs.map((doc) => toItem(doc.data()));
};

const awaitingReview = async (): Promise<StoreItem[]> => {
  const snap = await items().where('awaitingReview', '==', true).get();
  return snap.docs.map((doc) => toItem(doc.data()));
};

const all = async (): Promise<StoreItem[]> => {
  const snap = await items().get();
  return snap.docs.map((doc) => toItem(doc.data()));
};

const itemsRepo = {
  ref,
  newId,
  create,
  get,
  getMany,
  mutate,
  setStatus,
  setFeatured,
  setInstalls30d,
  bumpInstalls,
  listPublished,
  topPublished,
  byAuthor,
  awaitingReview,
  all,
};

export { itemsRepo };
