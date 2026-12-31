/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import type { BuildRecord } from '@rotp/game-core';
import { EFFECT_NAMES, EFFECT_WORDS } from './effect-arrival.constants';
import type { EffectName } from './useCanvasOverlayLoop.type';

const tellEffectOff = (effect: EffectName, record: BuildRecord | null): void => {
  log.error(`[Picture] ${EFFECT_WORDS[effect]} stays off: ${record?.failed ?? 0} of ${record?.programs ?? 0} programs were refused. ${record?.faults.join(' | ') ?? ''}`);
  toast({ id: `effect-off-${effect}`, message: textOf(msg('views-game-layer:picture.effectOff', { effect: textOf(EFFECT_NAMES[effect]) })), variant: 'danger', duration: 0 });
};

export { tellEffectOff };
