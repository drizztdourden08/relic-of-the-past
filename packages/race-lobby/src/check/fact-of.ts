/* @layer packages @kind logic */
import type { SharedSetup } from '@drizztdourden08/archipelia-lobby-protocol';

const factOf = ({ facts }: Pick<SharedSetup, 'facts'>, wanted: string): string | null =>
  facts.find(({ name }) => name === wanted)?.value ?? null;

export { factOf };
