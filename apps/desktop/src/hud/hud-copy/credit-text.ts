/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { BasedOn } from '@rotp/game-data';

const creditText = ({ name, author }: BasedOn): Text =>
  author === '' ? msg('hud-editor:packs.based-on-name', { name }) : msg('hud-editor:packs.based-on', { name, author });

export { creditText };
