/* @layer bridge-wasm @kind logic */
import { KIND } from '../ground-kinds/ground-kinds.constants';
import { GRASSY_SURFACES, GROWTH_INKS, ROLE, SURFACE, SURFACE_LOOKS } from './ground-surfaces.constants';
import type { GrowthInks, SurfaceLook } from './ground-surfaces.type';

const growthKind = (surface: number, ink: number, { ink: plain, dark }: GrowthInks): number => {
  if (ink === dark && surface === SURFACE.thicket) return KIND.edge;
  return ink === plain || ink === dark ? KIND.grass : KIND.solid;
};

const lookKind = ({ faces, joints, roles }: SurfaceLook, ink: number, own: number): number => {
  const hasRole = faces.includes(ink) || (joints.includes(ink) && roles.joint !== ROLE.none);
  return hasRole || own !== KIND.grass ? KIND.paved : own;
};

const surfaceKind = (surface: number, ink: number, own: number): number => {
  const growth = GROWTH_INKS.get(surface), look = SURFACE_LOOKS.get(surface);
  if (surface === SURFACE.plainSand) return KIND.paved;
  if (GRASSY_SURFACES.has(surface)) return KIND.grass;
  if (growth) return growthKind(surface, ink, growth);
  return look ? lookKind(look, ink, own) : own;
};

export { surfaceKind };
