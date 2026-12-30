/* @layer renderer-lib @kind constants */
import type { HomeEnd } from '@app/ipc/home-link-contract.type';
import type { HomeProblem, HomeProof } from './home-link.type';

const REASON_PROBLEMS: Readonly<Record<HomeEnd | Extract<HomeProof, { ok: false }>['reason'], HomeProblem | null>> = {
  certificate: 'not-host',
  'not-host': 'not-host',
  date: 'expired',
  expired: 'expired',
  'no-tls': 'old-host',
  'old-host': 'old-host',
  refused: 'old-host',
  'no-code': 'no-code',
  silent: null,
  closed: null,
};

export { REASON_PROBLEMS };
