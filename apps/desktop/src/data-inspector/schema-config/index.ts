/* @layer renderer-app @kind data */
import type { EntityKind } from '@rotp/game-data';
import { ACTOR_CONFIG } from './actor-config';
import { CHECK_CONFIG } from './check-config';
import { CONNECTION_CONFIG } from './connection-config.constants';
import { DUNGEON_CONFIG } from './dungeon-config';
import { ITEM_CONFIG } from './item-config';
import type { TextSchemaConfig } from './schema-config.type';
import { SCREEN_CONFIG } from './screen-config.constants';
import { TAG_CONFIG } from './tag-config.constants';

const SCHEMA_CONFIGS: Partial<Record<EntityKind, TextSchemaConfig>> = {
  screen: SCREEN_CONFIG,
  connection: CONNECTION_CONFIG,
  check: CHECK_CONFIG,
  item: ITEM_CONFIG,
  dungeon: DUNGEON_CONFIG,
  actor: ACTOR_CONFIG,
  tag: TAG_CONFIG,
};

export { SCHEMA_CONFIGS };
