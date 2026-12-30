/* @layer bridge-wasm @kind logic */
import { KIND } from '../ground-kinds/ground-kinds.constants';
import { GROWTH_INKS, ROLE, SURFACE, SURFACE_LOOKS } from './ground-surfaces.constants';

const GRASSY: ReadonlySet<number> = new Set([SURFACE.sand, SURFACE.forestFloor]);

const surfaceKind = (surface: number, ink: number, own: number): number => {
  const growth = GROWTH_INKS.get(surface), look = SURFACE_LOOKS.get(surface);
  if (surface === SURFACE.plainSand) return KIND.paved;
  if (GRASSY.has(surface)) return KIND.grass;
  if (growth) {
    if (ink === growth.dark && surface === SURFACE.thicket) return KIND.edge;
    return ink === growth.ink || ink === growth.dark ? KIND.grass : KIND.solid;
  }
  if (!look) return own;
  const hasRole = look.faces.includes(ink) || (look.joints.includes(ink) && look.roles.joint !== ROLE.none);
  return hasRole || own !== KIND.grass ? KIND.paved : own;
};

export { surfaceKind };
