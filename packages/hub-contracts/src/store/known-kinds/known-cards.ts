/* @layer shared-store @kind logic */
import { isStoreKind } from '../installed-types/is-store-kind';

const knownCards = <T extends { kind: unknown }>(cards: readonly T[]): T[] => cards.filter((card) => isStoreKind(card.kind));

export { knownCards };
