/* @layer electron-main @kind logic */
import { readFile } from 'fs/promises';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { CatalogInstaller, InstallInput } from '@drizztdourden08/brock-catalog/main';
import type { PackInstaller } from '@rotp/hub-contracts';
import { orPackError } from '../../or-pack-error';
import { storeFiles } from '../../store-files';

const catalogInstallerOf = (pack: PackInstaller): CatalogInstaller => {
  const { settleName } = pack;
  const install = async ({ file, report }: InstallInput) => {
    const bytes = new Uint8Array(await readFile(file));
    return orPackError(
      msg('main:store.installFailed'),
      () => pack.install(bytes, storeFiles, ({ done, total }) => report(done, total)),
    );
  };
  return {
    install,
    uninstall: (record) => orPackError(
      msg('main:store.uninstallFailed'),
      () => pack.uninstall(record.installedName, storeFiles),
    ),
    settleName: settleName && ((installedName, ownName) => settleName(installedName, ownName, storeFiles)),
  };
};

export { catalogInstallerOf };
