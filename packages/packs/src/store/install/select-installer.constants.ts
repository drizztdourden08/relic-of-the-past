/* @layer shared-store @kind constants */
import type { Container, PackInstaller } from '@rotp/hub-contracts';
import { msulInstaller } from '@rotp/msu/main';
import { rlangInstaller, rnamesInstaller } from '@rotp/languages';
import { rhudInstaller } from './install-rhud';
import { rspInstaller } from './install-rsp';
import { rsprInstaller } from './install-rspr';

const INSTALLERS: Record<Container, PackInstaller> = {
  msul: msulInstaller,
  rsp: rspInstaller,
  rlang: rlangInstaller,
  rnames: rnamesInstaller,
  rhud: rhudInstaller,
  rspr: rsprInstaller,
};

export { INSTALLERS };
