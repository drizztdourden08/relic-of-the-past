/* @layer renderer-components @kind logic */
import { hudChoiceName } from '@rotp/hud';
import type { LayoutRefs } from './layout-refs.type';

const choiceNames = ({ place, choices }: Pick<LayoutRefs, 'choices' | 'place'>): readonly string[] =>
  (place === 'menu' ? choices.map(({ id }) => hudChoiceName(id)) : []);

export { choiceNames };
