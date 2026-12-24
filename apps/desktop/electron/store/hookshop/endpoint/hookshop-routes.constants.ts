/* @layer electron-main @kind constants */
import type { CatalogConfig } from '@drizztdourden08/brock-catalog/main';
import { KINDS_QUERY } from '@rotp/hub-contracts';

const SAYS_KINDS = `?${new URLSearchParams(KINDS_QUERY).toString()}`;

const HOOKSHOP_ROUTES: CatalogConfig['routes'] = {
  home: { method: 'GET', path: `/home${SAYS_KINDS}` },
  list: { method: 'GET', path: `/items${SAYS_KINDS}` },
  item: { method: 'GET', path: `/items/:id${SAYS_KINDS}` },
};

export { HOOKSHOP_ROUTES };
