/* @layer renderer-app @kind entry */
import '@drizztdourden08/tessera/tokens.css';
import '../.brock/palette.css';
import './theme.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrockApp } from '@drizztdourden08/brock-react';
import { provideWebLocales } from '@drizztdourden08/brock-i18n/renderer';
import { setIssueMessages } from '@rotp/hud';
import englishHud from './locales/en/hud.json';
import { rendererModules } from '../.brock/modules.renderer';
import { appLocales } from '../.brock/locales';
import { rendererBootTasks } from '../.brock/boot.renderer';
import { screenTree } from '../.brock/screens';
import { appWidgetLayout, appWidgets } from '../.brock/widgets';
import { appReview } from '../.brock/review';
import { appTitleBar } from '../.brock/title-bar';
import { appTours } from '../.brock/tours';
import { appWidgetKits } from '../.brock/widget-kits';
import { appStartupPrompts } from '../.brock/startup';
import { appToolbars } from '../.brock/toolbars';
import { withOwnRowTabs } from './settings-controls/own-row-tabs';
import { withSearchWords } from './search-words';
import { rotpBugReport } from './bug-report/rotp-bug-report';
import { installAppShim } from './platform/api-shim';
import { installPictureRepair } from './sprites/repair-pictures';
import { installWidgetMirror } from './widget-mirror';
import { linkStreamerMode } from './randomizer/streamer/link-streamer-mode';
import { beforeQuit } from './shell/before-quit';
import { withOwnWords } from './shell/own-words';
import { rotpShellModule } from './shell/rotp-shell-module';
import { rotpControllersModule } from './controller-report/rotp-controllers-module';
import { rotpProfileHooks } from './profiles/rotp-profile-hooks';
import { useRaceWidgets } from './widget-gates/useRaceWidgets';
import { useWidgetDisabled } from './widget-gates/useWidgetDisabled';
import { shiftAtStart } from './launch-flags/shift-at-start';
import { stopBadModule } from './mods/run/stop-bad-module';
import { useAppWithMods } from './mods/shell/useAppWithMods';
import { DEVELOPER_TOOLS, SETTINGS, VOLUME } from './main.constants';
import { LEGAL_TEXT } from './legal.constants';
import { ROTP_DATA_DOMAINS } from './storage/data-domains.constants';
import { product } from './product';
import { APP_PROFILE_MODES } from './profile-modes';
import { useHubShowFlags } from './stores/hub-session';
import { useInputProfileMenu } from './shell/useInputProfileMenu';
import { useLiveSettings } from './settings-controls/lock-causes';
import type { AppSettings } from './settings.type';
import './log-bus';
import './hud/hud.css';
import './theme/hud-layout-editor/hud-layout-editor.css';
import './theme/data-manager/data-manager.css';
import './theme/dialogue-editor/lines.css';
import './theme/msu-studio/msu-studio.css';
import './theme/msu-studio/msu-files.css';
import './theme/msu-studio/accent-panel.css';
import './theme/music-widget/music-row.css';
import './theme/navigation-widget/minimap.css';
import './theme/sprite-picker/sprite-picker.css';
import './theme/store/store.css';

const locales = withOwnWords(appLocales);

installAppShim();
shiftAtStart.listen();
provideWebLocales(locales);
setIssueMessages(englishHud);
installPictureRepair();
installWidgetMirror();
linkStreamerMode();

const appTree = withSearchWords(withOwnRowTabs(screenTree));
const ownModules = [...rendererModules, rotpShellModule, rotpControllersModule];

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root element');

const App = () => {
  const app = useAppWithMods({ modules: ownModules, screenTree: appTree, widgets: appWidgets });
  const showFlags = useHubShowFlags();
  const inputProfileMenu = useInputProfileMenu();
  const settings = useLiveSettings(SETTINGS);
  const widgets = useRaceWidgets(app.widgets);
  return (
    <BrockApp<AppSettings>
      locales={locales}
      product={product}
      restoreNavigation={false}
      settings={settings}
      profileModes={APP_PROFILE_MODES}
      volume={VOLUME}
      developerTools={DEVELOPER_TOOLS}
      screenTree={app.screenTree}
      modules={app.modules}
      onBeforeQuit={beforeQuit}
      bootTasks={rendererBootTasks}
      widgets={widgets}
      widgetLayout={appWidgetLayout}
      widgetDisabled={useWidgetDisabled}
      review={appReview}
      titleBar={appTitleBar}
      tours={appTours}
      profileHooks={rotpProfileHooks}
      dataDomains={ROTP_DATA_DOMAINS}
      legalText={LEGAL_TEXT}
      showFlags={showFlags}
      widgetKits={appWidgetKits}
      bugReport={rotpBugReport}
      startupPrompts={appStartupPrompts}
      toolbars={appToolbars}
      toolbarPlacement="widgets"
      onModuleProblem={stopBadModule}
      menu={inputProfileMenu}
    />
  );
};

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
