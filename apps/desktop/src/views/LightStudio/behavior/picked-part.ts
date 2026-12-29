/* @layer renderer-components @kind logic */
import type { StageSelection } from '@app/stores/light-stage-store';
import type { KnownObjects, PickedPart } from './light-studio.type';

const pickedPart = ({ project, objects }: KnownObjects, selection: StageSelection | null, partId: string | null): PickedPart | null => {
  if (!selection || selection.kind === 'lamp') return null;
  const isPlaced = selection.kind === 'placed';
  const key = isPlaced ? selection.ids[0] : selection.place;
  const place = objects.find((found) => found.key === key) ?? null;
  const objectId = isPlaced ? place?.object.id : selection.object;
  const object = project.objects.find(({ id }) => id === objectId);
  if (!object) return null;
  const part = object.parts.find(({ id }) => id === partId) ?? object.parts[0];
  return part ? { object, part, place } : null;
};

export { pickedPart };
