/* @layer packages @kind constants */
const HUD_TYPE_TEXTS = import.meta.glob<string>('../../../../hud/src/types/{hud-value,hud-style,hud-node,hud-text,hud-shape}/*.type.ts', { eager: true, query: '?raw', import: 'default' });

const HUD_TYPE_ORDER = ['hud-value', 'hud-box', 'hud-container', 'hud-node', 'hud-element', 'hud-text', 'hud-shape', 'hud-state', 'hud-style'] as const;

export { HUD_TYPE_ORDER, HUD_TYPE_TEXTS };
