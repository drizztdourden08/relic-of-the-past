/* @layer packages @kind constants */
const HUD_TYPE_TEXTS = import.meta.glob<string>('../../../../hud/src/types/{hud-value,hud-style,hud-node,hud-text,hud-shape,hud-interact}/*.type.ts', { eager: true, query: '?raw', import: 'default' });

const HUD_TYPE_ORDER = ['hud-value', 'hud-box', 'hud-container', 'hud-node', 'hud-element', 'hud-words', 'hud-text', 'hud-shape', 'hud-state', 'hud-style'] as const;

const KNOWN_RE = /^(?:type|interface) (\w+)/gm;
const USED_RE = /\b(?:Hud|Sdl)\w+/g;
const MEMBER_RE = / \w+\??: [^;{}]+;(?= )/g;
const CUT_UNION_RE = /(\n {2}\| [^\n;]+)(?=\n\n)/g;

export { CUT_UNION_RE, HUD_TYPE_ORDER, HUD_TYPE_TEXTS, KNOWN_RE, MEMBER_RE, USED_RE };
