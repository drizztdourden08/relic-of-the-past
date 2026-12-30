/* @layer tooling-scripts @kind script */
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { loadConfig } from './config.mjs';
import { log, warn, fail, readArgs, run, capture, captureOrNull, sleep } from './run.mjs';

const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || '';
const ext = process.platform === 'win32' ? '.exe' : '';
const tool = (sub, name) => (sdk ? join(sdk, sub, name + ext) : name + ext);
const adb = tool('platform-tools', 'adb');
const emulatorBin = tool('emulator', 'emulator');
const APP_ID = 'com.relicofthepast.app';
const DEBUG_APP_ID = `${APP_ID}.debug`;

const HELP = `Builds the Android app, installs it and starts it. Without a name it uses an emulator only.
  pnpm push:android                    build, install and launch on the emulator
  pnpm push:android --apk <path>       install a prebuilt APK
  pnpm push:android --device <serial>  use this device; the only way to reach a real one
  pnpm push:android --list             list the devices, touch none of them
  pnpm emulator:start                  boot the emulator
  pnpm push:android --help             this text, nothing else happens`;

const OPTIONS = {
  apk: { type: 'string' },
  device: { type: 'string' },
  'emulator-only': { type: 'boolean' },
  list: { type: 'boolean' },
};

const isEmulator = (serial) => serial.startsWith('emulator-');

const onlineSerials = () =>
  capture(adb, ['devices'])
    .split('\n')
    .slice(1)
    .filter((line) => line.trim().endsWith('\tdevice'))
    .map((line) => line.split('\t')[0]);

const listDevices = () => {
  const serials = onlineSerials();
  if (serials.length === 0) log('No device is online.');
  for (const serial of serials) log(`${serial}  ${isEmulator(serial) ? 'emulator' : 'real device, only with --device'}`);
};

const isBooted = (serial) => captureOrNull(adb, ['-s', serial, 'shell', 'getprop', 'sys.boot_completed']) === '1';

const waitForEmulator = () => {
  for (let i = 0; i < 180; i += 1) {
    const booted = onlineSerials().find((serial) => isEmulator(serial) && isBooted(serial));
    if (booted) return booted;
    sleep(1000);
  }
  return fail('Emulator did not finish booting within 3 minutes.');
};

const bootEmulator = (avd) => {
  log(`Booting AVD "${avd}"...`);
  const child = spawn(emulatorBin, ['-avd', avd, '-no-snapshot', '-no-boot-anim'], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  child.unref();
  return waitForEmulator();
};

const chosenEmulator = (avd) => {
  const emulators = onlineSerials().filter(isEmulator);
  const wanted = process.env.ANDROID_SERIAL;
  if (wanted && emulators.includes(wanted)) return wanted;
  if (emulators.length > 1) return fail(`Several emulators are online (${emulators.join(', ')}). Name one with --device.`);
  if (emulators.length === 1) return emulators[0];
  try {
    return bootEmulator(avd);
  } catch {
    return fail(`Couldn't boot AVD "${avd}". Create it, or name a device with --device.`);
  }
};

const targetOf = (device, avd) => {
  if (!device) return chosenEmulator(avd);
  if (!onlineSerials().includes(device)) return fail(`Device ${device} is not online. --list shows the ones that are.`);
  return device;
};

const pushRoms = (serial) => {
  const local = join(process.cwd(), 'test-roms');
  mkdirSync(local, { recursive: true });
  if (readdirSync(local).length === 0) {
    warn(`No ROMs in ${local}. Add some there to push them to the device.`);
    return;
  }
  log('Pushing test-roms -> /sdcard/Download/test-roms...');
  run(adb, ['-s', serial, 'push', local, '/sdcard/Download/']);
  run(
    adb,
    [
      '-s',
      serial,
      'shell',
      'for f in /sdcard/Download/test-roms/*; do am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d "file://$f"; done',
    ],
    { stdio: 'ignore' },
  );
};

const deployCapacitor = (serial) => {
  const android = join(process.cwd(), 'apps', 'desktop', 'mobile', 'android');
  if (!existsSync(android)) {
    fail('No Android project at apps/desktop/mobile/android. See docs/contributing/testing-linux-and-android.md.');
  }
  log('Building debug APK...');
  run('pnpm', ['--dir', 'apps/desktop', 'exec', 'brock', 'mobile', 'build'], { shell: true });
  const apk = join(android, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
  log(`Installing + launching on ${serial}...`);
  run(adb, ['-s', serial, 'install', '-r', apk]);
  run(adb, ['-s', serial, 'shell', 'am', 'force-stop', DEBUG_APP_ID], { stdio: 'ignore' });
  run(adb, ['-s', serial, 'shell', 'monkey', '-p', DEBUG_APP_ID, '-c', 'android.intent.category.LAUNCHER', '1'], {
    stdio: 'ignore',
  });
  log(`Installed and launched on ${serial}.`);
};

const main = () => {
  const { apk, device, 'emulator-only': emulatorOnly, list } = readArgs(OPTIONS, HELP);
  if (apk && !existsSync(apk)) fail(`APK not found: ${apk}`);

  try {
    capture(adb, ['version']);
  } catch {
    fail('adb not found. Install the Android SDK and set ANDROID_HOME. See docs/contributing/testing-linux-and-android.md.');
  }

  if (list) return listDevices();
  const serial = targetOf(device, loadConfig().avdName);
  log(`Android device online: ${serial}.`);

  if (emulatorOnly) return undefined;
  pushRoms(serial);
  if (!apk) return deployCapacitor(serial);
  run(adb, ['-s', serial, 'install', '-r', apk]);
  return log('APK installed.');
};

main();
