/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { BY_FLUTE, FIRST_SPECIAL_AREA, FLUTE_COST, ORIGINAL_BIRD } from './route.constants';
import type { SearchMove, SearchRun, SearchStep } from './search-run.type';

const isUnderSky = (graph: AtlasGraph, { node }: SearchStep): boolean => {
  const place = graph.places[valueAt(graph.place, node)];
  return place !== undefined && !place.indoors && place.index < FIRST_SPECIAL_AREA && graph.swims[node] !== 1;
};

const flying = ({ graph, open, has, reach }: SearchRun): SearchMove => {
  const { fromLight, fromDark, hearsRabbit } = has.bird ?? ORIGINAL_BIRD;
  const hasFlown = { light: false, dark: false };
  return (step) => {
    const { node, spot, spent, asLink } = step;
    const isDark = graph.places[valueAt(graph.place, node)]?.isDarkWorld === true;
    const world = isDark ? 'dark' : 'light';
    const isMute = !asLink && open.isRabbitIn(valueAt(graph.place, node)) && !hearsRabbit;
    if (hasFlown[world] || isMute || !isUnderSky(graph, step)) return;
    hasFlown[world] = true;
    for (const landing of isDark ? fromDark : fromLight) {
      const to = valueAt(graph.flights, landing, -1);
      if (to >= 0) reach(to, spent + FLUTE_COST, spot, BY_FLUTE - landing);
    }
  };
};

export { flying };
