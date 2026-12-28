/* @layer renderer-lib @kind logic */
import type { PatternValue } from '@drizztdourden08/tessera/composites';
import { LOCAL_HOST } from './lobby-draft.constants';
import type { LobbyDraft } from './lobby-draft.type';

const typedAddressOf = ({ location, address }: Pick<LobbyDraft, 'location' | 'address'>): PatternValue => {
  const isUntouched = address.kind === 'host' && address.host === undefined;
  return location === 'local' && isUntouched ? { ...address, host: LOCAL_HOST } : address;
};

export { typedAddressOf };
