/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SectionDef } from '@drizztdourden08/brock-react';

const DIRECTIONS_SECTIONS: SectionDef[] = [
  {
    id: 'directions',
    title: msg('profiles:controls.directions.title'),
    items: [
      { key: 'oppositeDirections', label: msg('profiles:controls.directions.opposite.label'), description: msg('profiles:controls.directions.opposite.description'), keywords: 'left right up down together both opposite directions' },
    ],
  },
];

export { DIRECTIONS_SECTIONS };
