/* @layer renderer-lib @kind logic */
import { BRACKETS } from './map-page.constants';

const nameInside = (name: string, place: string): string => {
  if (place === '' || !name.startsWith(place)) return name;
  const rest = name.slice(place.length).trim();
  return BRACKETS.some(([open, close]) => rest.startsWith(open) && rest.endsWith(close)) ? rest.slice(1, -1) : name;
};

export { nameInside };
