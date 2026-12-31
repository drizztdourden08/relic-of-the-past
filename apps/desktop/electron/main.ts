/* @layer electron-main @kind entry */
import { app } from 'electron';
import { bootstrapApp } from '@drizztdourden08/brock-electron/main';
import { createUpdaterMain } from '@drizztdourden08/brock-updater/main';
import { mainModules } from '../.brock/modules.main';
import { mainBootTasks } from '../.brock/boot.main';
import { mainHandlers } from '../.brock/handlers.main';
import { mainLocales } from '../.brock/locales.main';
import { product } from '../src/product';
import { rotpProfileHooks } from '../src/profiles/rotp-profile-hooks';
import { ROTP_AUTOMATION_FLAGS } from './automation/automation-flags.constants';
import { rotpRendererFlags } from './automation/rotp-renderer-flags';
import { ROTP_DATA_DOMAINS } from '../src/storage/data-domains.constants';
import { installedFileGuard } from './storage/installed-file-guard';
import { sanctuaryBugReport } from './sanctuary/bug-report';
import { closeWebRtc } from './lifecycle/close-web-rtc';
import { crossOutStartNote } from './lifecycle/cross-out-start-note';
import { keepMuted } from './lifecycle/keep-muted';
import { endProcess } from './lifecycle/end-in-time';
import { onReady } from './lifecycle/on-ready';
import { onWindow } from './lifecycle/on-window';
import { LAUNCHER_UPDATES_ENV } from './main.constants';

app.disableDomainBlockingFor3DAPIs();
endProcess(app);
keepMuted(app);
closeWebRtc(app);
crossOutStartNote(app);

const updater = createUpdaterMain({ offWhenEnv: LAUNCHER_UPDATES_ENV });
const modules = mainModules.map((module) => (module.id === updater.id ? updater : module));

bootstrapApp(product, {
  modules,
  bootTasks: mainBootTasks,
  handlers: mainHandlers,
  locales: mainLocales,
  automationFlags: ROTP_AUTOMATION_FLAGS,
  dataDomains: ROTP_DATA_DOMAINS,
  fileGuard: installedFileGuard,
  profileHooks: rotpProfileHooks,
  rendererFlags: rotpRendererFlags,
  bugReport: sanctuaryBugReport,
  onReady,
  onWindow,
});
