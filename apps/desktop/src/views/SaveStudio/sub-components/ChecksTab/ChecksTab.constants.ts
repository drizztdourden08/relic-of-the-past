/* @layer renderer-components @kind constants */
import type { I18n, MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { SchemaConfig, TableColumn } from '@drizztdourden08/tessera/data';
import type { WriteRefusal } from '@rotp/navigation';
import type { CheckState, CheckWorld } from './ChecksTab.type';

const CHECKS_TAB_ID = 'checks';

const CHECKS_TAB_ORDER = 4;

const NAME_PATH = 'name';

const STATE_PATH = 'state';

const STATE_WIDTH = 88;

const WRITE_PATH = 'write';

const NO_PLACE = '';

const WORLD_KEYS: Record<CheckWorld, MessageKey> = {
  light: 'game-labels:group.lightWorld',
  dark: 'game-labels:group.darkWorld',
  none: 'save-studio-checks:world.none',
};

const STATE_KEYS: Record<CheckState, MessageKey> = {
  done: 'save-studio-checks:state.done',
  open: 'save-studio-checks:state.open',
};

const REFUSAL_NAME_KEYS: Record<WriteRefusal, MessageKey> = {
  'no-detection': 'save-studio-checks:refusal-name.no-detection',
  counter: 'save-studio-checks:refusal-name.counter',
  'shop-or-pond': 'save-studio-checks:refusal-name.shop-or-pond',
  'second-bank': 'save-studio-checks:refusal-name.second-bank',
  derived: 'save-studio-checks:refusal-name.derived',
  'item-byte': 'save-studio-checks:refusal-name.item-byte',
  'not-saved': 'save-studio-checks:refusal-name.not-saved',
  'still-held': 'save-studio-checks:refusal-name.still-held',
};

const optionsOf = (keys: Readonly<Record<string, MessageKey>>, t: I18n['t']) => (
  Object.entries(keys).map(([value, key]) => ({ value, label: t(key) }))
);

const checksSchemaConfig = (t: I18n['t']): SchemaConfig => ({
  order: [NAME_PATH, 'world', 'region', 'dungeon', STATE_PATH, WRITE_PATH],
  labels: {
    [NAME_PATH]: t('save-studio-checks:column.check'),
    world: t('save-studio-checks:column.world'),
    region: t('save-studio-checks:column.region'),
    dungeon: t('save-studio-checks:column.dungeon'),
    [STATE_PATH]: t('save-studio-checks:column.state'),
    [WRITE_PATH]: t('save-studio-checks:column.write'),
  },
  hidden: ['id'],
  kinds: { [NAME_PATH]: 'string', region: 'string', dungeon: 'string' },
  options: {
    world: optionsOf(WORLD_KEYS, t),
    [STATE_PATH]: optionsOf(STATE_KEYS, t),
    [WRITE_PATH]: [{ value: 'writable', label: t('save-studio-checks:write.writable') }, ...optionsOf(REFUSAL_NAME_KEYS, t)],
  },
});

const CHECKS_COLUMNS: readonly TableColumn[] = [
  { path: STATE_PATH, width: STATE_WIDTH },
  { path: NAME_PATH, grow: true },
  { path: WRITE_PATH, fit: true },
];

const MARK_DONE_KEY: MessageKey = 'save-studio-checks:change.mark-done';

const MARK_OPEN_KEY: MessageKey = 'save-studio-checks:change.mark-open';

export {
  CHECKS_COLUMNS, CHECKS_TAB_ID, CHECKS_TAB_ORDER, MARK_DONE_KEY, MARK_OPEN_KEY, NAME_PATH, NO_PLACE, REFUSAL_NAME_KEYS, STATE_KEYS, STATE_PATH,
  WRITE_PATH, checksSchemaConfig,
};
