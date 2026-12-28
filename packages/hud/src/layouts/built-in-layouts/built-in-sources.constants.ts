/* @layer shared-hud @kind data */
import bottomRightJson from '../../../data/layouts/bottom-right.json';
import compactJson from '../../../data/layouts/compact.json';
import defaultJson from '../../../data/layouts/default.json';
import modernJson from '../../../data/layouts/modern.json';
import modernStreamJson from '../../../data/layouts/modern-stream.json';
import relicJson from '../../../data/layouts/relic.json';

const BUILT_IN_SOURCES = [
  { json: defaultJson, source: 'built-in/default.json' },
  { json: relicJson, source: 'built-in/relic.json' },
  { json: modernJson, source: 'built-in/modern.json' },
  { json: modernStreamJson, source: 'built-in/modern-stream.json' },
  { json: compactJson, source: 'built-in/compact.json' },
  { json: bottomRightJson, source: 'built-in/bottom-right.json' },
] as const;

export { BUILT_IN_SOURCES };
