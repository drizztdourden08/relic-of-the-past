/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import { hearsHim } from './hears-him';
import { BY_FLUTE, FLUTE_COST, ORIGINAL_BIRD } from './route.constants';
import type { SearchMove, SearchRun } from './search-run.type';

const flying = (run: SearchRun): SearchMove => {
  const { graph, has, reach } = run;
  const { fromLight, fromDark } = has.bird ?? ORIGINAL_BIRD;
  const left = { light: fromLight, dark: fromDark };
  return (step) => {
    const { node, spot, spent } = step;
    const world = graph.places[valueAt(graph.place, node)]?.isDarkWorld === true ? 'dark' : 'light';
    if (left[world].length === 0 || !hearsHim(run, step)) return;
    for (const landing of left[world]) {
      const to = valueAt(graph.flights, landing, -1);
      if (to >= 0) reach(to, spent + FLUTE_COST, spot, BY_FLUTE - landing);
    }
    left[world] = [];
  };
};

export { flying };
