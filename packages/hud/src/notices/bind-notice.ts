/* @layer shared-hud @kind logic */
import { mapControlNodes } from '../engine/control-nodes';
import { NOTICE_PICTURE_MARK, NOTICE_TEXT_MARKS } from './notices.constants';
import type { HudContainer, HudElementSpec } from '../types/hud-node';
import type { HudNoticeValues } from '../types/hud-notices';
import type { Bind } from './bind-notice.type';

const filled = (text: string, values: HudNoticeValues): string => NOTICE_TEXT_MARKS.reduce(
  (out, mark) => out.split(`{${mark}}`).join(values[mark] ?? ''),
  text,
);

const boundSpec = (spec: HudElementSpec, values: HudNoticeValues, bind: Bind): HudElementSpec => {
  if (spec.type === 'text' && typeof spec.value === 'string') return { ...spec, value: filled(spec.value, values) };
  if (spec.type === 'sprite' && spec.file === NOTICE_PICTURE_MARK) return { ...spec, file: values.picture ?? '' };
  if (spec.type === 'repeat') return { ...spec, child: bind(spec.child) };
  if (spec.type === 'controls') return mapControlNodes(spec, bind);
  if (spec.type === 'switch') {
    return {
      ...spec,
      cases: spec.cases.map((entry) => ({ ...entry, node: bind(entry.node) })),
      ...(spec.otherwise ? { otherwise: bind(spec.otherwise) } : {}),
    };
  }
  return spec;
};

const bindNotice = (node: HudContainer, values: HudNoticeValues): HudContainer => {
  const bind: Bind = (child) => (
    child.kind === 'container'
      ? { ...child, children: child.children.map(bind) }
      : { ...child, element: boundSpec(child.element, values, bind) }
  );
  return { ...node, children: node.children.map(bind) };
};

export { bindNotice };
