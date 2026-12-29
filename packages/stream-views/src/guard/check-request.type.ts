/* @layer shared-types @kind types */
type PeerKind = 'this-computer' | 'network' | 'outside';

interface RequestFacts {
  method: string;
  host: string | null;
  origin: string | null;
  peer: PeerKind;
  key: string | null;
}

interface GuardRules {
  hosts: readonly string[];
  networkKey: string | null;
}

type Refusal = 'peer' | 'host' | 'origin' | 'method' | 'key';

export type { GuardRules, PeerKind, Refusal, RequestFacts };
