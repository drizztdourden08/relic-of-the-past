/* @layer shared-types @kind types */
interface HomeHost {
  host: string;
  port: number;
}

type HomeAnswer =
  | { kind: 'answer'; fingerprint: string; isInDate: boolean; status: number; body: string }
  | { kind: 'no-tls' }
  | { kind: 'silent' };

type HomeEnd = 'certificate' | 'date' | 'refused' | 'no-tls' | 'silent' | 'closed';

type HomeSocketEvent =
  | { id: string; kind: 'open' }
  | { id: string; kind: 'message'; text: string }
  | { id: string; kind: 'close'; code: number; reason: HomeEnd };

interface HomeSocketRequest extends HomeHost {
  id: string;
  path: string;
  fingerprint: string;
}

interface HomeLinkInvokeContract {
  'homeLink:ask': (host: HomeHost) => Promise<HomeAnswer>;
  'homeLink:open': (request: HomeSocketRequest) => Promise<void>;
  'homeLink:send': (id: string, text: string) => Promise<void>;
  'homeLink:close': (id: string) => Promise<void>;
}

export type { HomeAnswer, HomeEnd, HomeHost, HomeLinkInvokeContract, HomeSocketEvent, HomeSocketRequest };
