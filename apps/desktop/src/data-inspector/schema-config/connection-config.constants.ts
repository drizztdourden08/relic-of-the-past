/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { TextSchemaConfig } from './schema-config.type';

const CONNECTION_CONFIG: TextSchemaConfig = {
  defaultColumns: ['id', 'kind', 'screenId', 'toConnectionId', 'canExit', 'dungeonId'],
  formats: {
    'gameId.entranceId': 'hex2',
    'gameId.stairIndex': 'hex2',
    'gameId.exitId': 'hex2',
  },
  groups: [
    { id: 'identity', label: msg('views-data-inspector:group.identity'), paths: ['id', 'kind', 'tags'] },
    { id: 'endpoints', label: msg('views-data-inspector:group.endpoints'), paths: ['screenId', 'toConnectionId', 'canExit'] },
    { id: 'context', label: msg('views-data-inspector:group.context'), paths: ['dungeonId', 'gatedBy', 'placement'] },
    { id: 'access', label: msg('views-data-inspector:group.access'), paths: ['requirements'] },
    { id: 'navigation', label: msg('views-data-inspector:group.navigation'), paths: ['nav'] },
  ],
};

export { CONNECTION_CONFIG };
