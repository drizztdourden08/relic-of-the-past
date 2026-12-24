/* @layer renderer-app @kind constants */
import { progressTierOptions } from '@rotp/game-data';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { TextSchemaConfig } from './schema-config.type';

const SCREEN_CONFIG: TextSchemaConfig = {
  defaultColumns: ['id', 'name', 'kind', 'world', 'areaId', 'locationId'],
  options: {
    'variant.progressTier': progressTierOptions(),
  },
  formats: {
    'gameId.roomIndex': 'hex4',
    'gameId.overworldIndex': 'hex2',
    'gameId.palaceIndex': 'hex2',
    'gameId.entranceId': 'hex2',
  },
  groups: [
    { id: 'identity', label: msg('views-data-inspector:group.identity'), paths: ['id', 'name', 'gameId'] },
    { id: 'placement', label: msg('views-data-inspector:group.placement'), paths: ['world', 'areaId', 'locationId', 'position'] },
    { id: 'classification', label: msg('views-data-inspector:group.classification'), paths: ['kind', 'interiorKind', 'tags'] },
    { id: 'contents', label: msg('views-data-inspector:group.contents'), paths: ['spawns', 'triggerIds', 'variant'] },
    { id: 'navigation', label: msg('views-data-inspector:group.navigation'), paths: ['nav'] },
  ],
};

export { SCREEN_CONFIG };
