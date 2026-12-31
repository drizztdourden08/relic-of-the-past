/* @layer packages @kind logic */
import type { ObjectShape } from './object-shape.type';
import { OBJECT_SHAPES } from './object-shapes.constants';

const shapes = new Map(OBJECT_SHAPES.flatMap((shape): [number, ObjectShape][] => shape.objects.split(' ').map((id) => [Number.parseInt(id, 16), shape])));

const shapeOf = (object: number): ObjectShape | null => shapes.get(object) ?? null;

export { shapeOf };
