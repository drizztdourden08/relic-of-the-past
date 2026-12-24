/* @layer electron-main @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { copyRefusal, licenseById } from '@rotp/hub-contracts';
import { mainText } from '../lib/main-text';

const copyRefusalText = (license: string): string | null => {
  if (copyRefusal(license) === null) return null;
  return mainText(licenseById(license)
    ? msg('main:store.copyNotAllowed', { license })
    : msg('main:store.copyUnknownLicense'));
};

export { copyRefusalText };
