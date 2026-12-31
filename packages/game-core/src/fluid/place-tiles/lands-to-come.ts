/* @layer bridge-wasm @kind logic */
import { placeSources } from './place-sources';

const landsToCome = (): readonly number[] => {
  const ahead = placeSources.ahead();
  return ahead.length > 0 ? ahead : placeSources.soon();
};

export { landsToCome };
