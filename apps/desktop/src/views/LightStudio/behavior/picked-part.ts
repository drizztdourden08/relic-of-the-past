/* @layer renderer-components @kind logic */
import type { StageSelection } from '@app/stores/light-stage-store';
import type { PickedPart, StudioModel } from './light-studio.type';

const pickedPart = ({ project, objects }: Pick<StudioModel, 'project' | 'objects'>, selection: StageSelection | null, partId: string | null): PickedPart | null => {
  if (!selection || selection.kind === 'lamp') return null;
  const key = selection.kind === 'object' ? selection.place : selection.ids[0];
  const place = objects.find((found) => found.key === key) ?? null;
  const objectId = selection.kind === 'object' ? selection.object : place?.object.id;
  const object = project.objects.find(({ id }) => id === objectId);
  const part = object?.parts.find(({ id }) => id === partId) ?? object?.parts[0];
  return object && part ? { object, part, place } : null;
};

export { pickedPart };
