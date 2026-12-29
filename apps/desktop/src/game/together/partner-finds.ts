/* @layer bridge-wasm @kind logic */
import type { PartnerFind } from './together.type';

const createPartnerFinds = () => {
  const listeners = new Set<(find: PartnerFind) => void>();

  return {
    add: (listener: (find: PartnerFind) => void): (() => void) => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    tell: (find: PartnerFind): void => listeners.forEach((listener) => listener(find)),
  };
};

const partnerFinds = createPartnerFinds();

export { partnerFinds };
