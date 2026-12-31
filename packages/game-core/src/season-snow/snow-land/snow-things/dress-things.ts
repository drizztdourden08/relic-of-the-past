/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import type { SnowDraft } from '../snow-land.type';
import { valueAt } from '../value-at';
import { formOfThing } from './form-of-thing';
import { layBones } from './lay-bones';
import { layCapColumn } from './lay-cap';
import { layPlateauColumn } from './lay-plateau';
import { layTerraces } from './lay-terraces';
import { leaveOpen } from './leave-open';
import { ownThings } from './own-things';
import { profileOfThing } from './profile-of-thing';
import type { ThingWork } from './snow-things.type';
import { standFree } from './stand-free';
import { thingRules } from './thing-rules';

const dressThing = (work: ThingWork, found: FoundObject, number: number): void => {
  const form = formOfThing(found.object.name);
  if (form === 'lying') layBones(work, found);
  if (form === 'terrace') layTerraces(work, found);
  if (form !== 'cap' && form !== 'plateau') return;
  const profile = profileOfThing(work, found, number), layColumn = form === 'cap' ? layCapColumn : layPlateauColumn;
  if (!profile) return;
  for (let x = profile.left; x <= profile.right; x += 1) if (valueAt(profile.tops, x) >= 0) layColumn({ work, number, found, profile, x });
};

const dressThings = (draft: SnowDraft): void => {
  const work: ThingWork = { draft, owners: new Int16Array(draft.sorts.length).fill(-1), rules: thingRules(draft) };
  ownThings(work);
  for (const [number, found] of draft.found.entries()) dressThing(work, found, number);
  for (const found of draft.found) {
    leaveOpen(work, found);
    standFree(work, found);
  }
};

export { dressThings };
