/* @layer shared-store @kind constants */
import type { Container, KindFacts, FirstEntry } from '@rotp/hub-contracts';
import { characterFacts, hudFacts, musicFacts, spritesFacts } from '@rotp/hub-contracts';
import { languageFacts } from './language-facts';
import { namesFacts } from './names-facts';

const FACTS: Record<Container, (entry: FirstEntry) => KindFacts | null> = {
  msul: musicFacts,
  rsp: characterFacts,
  rlang: languageFacts,
  rnames: namesFacts,
  rhud: hudFacts,
  rspr: spritesFacts,
};

export { FACTS };
