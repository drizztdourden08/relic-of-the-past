/* @layer tooling-scripts @kind script */
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadConfig, VM_CONFIG_PATH } from './config.mjs';
import { log, fail, readArgs, run, runAllowingFailure } from './run.mjs';

const VBOXMANAGE = process.env.VBOXMANAGE || 'C:\\Program Files\\Oracle\\VirtualBox\\VBoxManage.exe';
const ROMS_DIR = 'test-roms';
const SRC_SHARE = 'relic-src';

const HELP = `Builds the app in the Linux VM named in vm.json and starts it there.
  pnpm push:linux                 build and launch on the VM
  pnpm push:linux --build-only    build the AppImage only
  pnpm push:linux --help          this text, nothing else happens`;

const toUnc = (distro, wslPath) =>
  `\\\\wsl.localhost\\${distro}${wslPath.replace(/\//g, '\\')}`;

const prepareWinKey = (config, identityFile) => {
  const dst = join(process.env.TEMP || 'C:\\Windows\\Temp', 'rotp_vm_key');
  runAllowingFailure('icacls', [dst, '/grant', `${process.env.USERNAME}:F`], { stdio: 'ignore' });
  rmSync(dst, { force: true });
  const isWinPath = /^[A-Za-z]:[\\/]/.test(identityFile);
  const src = isWinPath ? identityFile : toUnc(config.wslDistro, identityFile);
  copyFileSync(src, dst);
  run('icacls', [dst, '/inheritance:r'], { stdio: 'ignore' });
  run('icacls', [dst, '/grant:r', `${process.env.USERNAME}:F`], { stdio: 'ignore' });
  return dst;
};

const mountShare = ({ vmName, shareName, hostPath, sshArgs, target, mountPoint }) => {
  mkdirSync(hostPath, { recursive: true });
  runAllowingFailure(VBOXMANAGE, ['sharedfolder', 'add', vmName, '--name', shareName, '--hostpath', hostPath, '--transient'], {
    stdio: 'ignore',
  });
  run('ssh', [
    ...sshArgs,
    target,
    `bash -lc 'mkdir -p ${mountPoint} && (mountpoint -q ${mountPoint} || sudo mount -t vboxsf -o uid=$(id -u),gid=$(id -g) ${shareName} ${mountPoint})'`,
  ]);
};

const syncFromShare = (sshArgs, target) => {
  log('Syncing source tree from shared folder -> ~/relic...');
  run('ssh', [
    ...sshArgs,
    target,
    `bash -lc 'rsync -a --delete --exclude node_modules --exclude .git --exclude dist --exclude release ~/relic-src/ ~/relic/'`,
  ]);
};

const buildInVm = (sshArgs, target) => {
  log('Building Linux app in VM...');
  run('ssh', [
    ...sshArgs,
    target,
    `bash -lc 'cd ~/relic && bash tooling/deploy/build-in-vm.sh'`,
  ]);
};

const main = () => {
  const { 'build-only': buildOnly } = readArgs({ 'build-only': { type: 'boolean' } }, HELP);
  const config = loadConfig();

  if (!config.vm) {
    fail(`No VM target in ${VM_CONFIG_PATH}. Copy vm.example.json -> vm.json and fill the "vm" block.`);
  }

  const { host, user, identityFile, port } = config.vm;
  const target = `${user}@${host}`;
  const key = identityFile ? prepareWinKey(config, identityFile) : null;
  const idFlag = key ? ['-i', key] : [];
  const sslOpt = ['-o', 'StrictHostKeyChecking=accept-new'];
  const scpArgs = [...(port ? ['-P', String(port)] : []), ...idFlag, ...sslOpt];
  const sshArgs = ['-n', ...(port ? ['-p', String(port)] : []), ...idFlag, ...sslOpt];

  log(`Mounting source tree -> ${target}:~/relic-src`);
  mountShare({ vmName: config.vmName, shareName: SRC_SHARE, hostPath: process.cwd(), sshArgs, target, mountPoint: '~/relic-src' });

  syncFromShare(sshArgs, target);

  buildInVm(sshArgs, target);

  if (buildOnly) return;

  log(`Mounting ${ROMS_DIR} -> ${target}:~/${ROMS_DIR}`);
  mountShare({
    vmName: config.vmName, shareName: ROMS_DIR, hostPath: join(process.cwd(), ROMS_DIR), sshArgs, target, mountPoint: `~/${ROMS_DIR}`,
  });

  const installer = resolve(import.meta.dirname, 'vm-install-desktop.sh');
  const icon = resolve(import.meta.dirname, '../../apps/desktop/public/logos/logo/logo-256.png');
  run('ssh', [...sshArgs, target, 'mkdir', '-p', '.local/share/icons', '.local/share/applications']);
  run('scp', [...scpArgs, installer, `${target}:vm-install-desktop.sh`]);
  run('scp', [...scpArgs, icon, `${target}:.local/share/icons/relic-of-the-past.png`]);
  log('Installing dock entry...');
  run('ssh', [...sshArgs, target, 'bash', 'vm-install-desktop.sh']);
  log('Launching on the VM...');
  run('ssh', [...sshArgs, target, 'bash', 'vm-launch.sh']);
  log('Pushed and launched on the VM.');
};

main();
