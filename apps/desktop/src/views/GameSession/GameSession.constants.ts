/* @layer renderer-appshell @kind constants */
import type { ViewStorage } from '@drizztdourden08/tessera/data';
import type { GameSettings } from '@rotp/features';
import { loadViewSnapshot, saveViewSnapshot } from '@app/storage/ui-views';

const TITLEBAR_HEIGHT = 38;

const TITLE_BAR_HINT_ATTRIBUTE = 'data-title-bar-hint';

const TITLE_BAR_HINT_MODE: GameSettings['windowMode'] = 'borderless';

const HOME_HUB = 'game';

const GAME_CONTEXT = 'game';

const DATA_INSPECTOR_SCREEN = 'data-inspector';

const NAVIGATION_WIDGET_ID = 'navigation';

const DATA_VIEW_STORAGE: ViewStorage = { load: loadViewSnapshot, save: saveViewSnapshot };

export { DATA_INSPECTOR_SCREEN, DATA_VIEW_STORAGE, GAME_CONTEXT, HOME_HUB, NAVIGATION_WIDGET_ID, TITLE_BAR_HINT_ATTRIBUTE, TITLE_BAR_HINT_MODE, TITLEBAR_HEIGHT };
