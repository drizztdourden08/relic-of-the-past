/* @layer packages @kind constants */
const BUILD_LIST_KIND = 'rotp-builds';

const BUILD_LIST_VERSION = 1;

const RELEASE_DOWNLOADS = 'https://github.com/drizztdourden08/relic-of-the-past/releases/download';

const SYSTEM_OF_PLATFORM: Readonly<Record<string, string>> = { win32: 'windows', darwin: 'macos', linux: 'linux' };

const LISTED_SYSTEMS: readonly string[] = ['windows', 'macos', 'linux', 'android'];

const ANDROID_SYSTEM = 'android';

const ANDROID_PACKAGE = 'base.apk';

const APP_ARCHIVE = 'app.asar';

const RELEASE_VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

const SHA256_HEX = /^[0-9a-f]{64}$/;

const KEPT_LISTS = 20;

export {
  ANDROID_PACKAGE, ANDROID_SYSTEM, APP_ARCHIVE, BUILD_LIST_KIND, BUILD_LIST_VERSION, KEPT_LISTS, LISTED_SYSTEMS, RELEASE_DOWNLOADS, RELEASE_VERSION, SHA256_HEX, SYSTEM_OF_PLATFORM,
};
