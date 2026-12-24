/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HudShipProblem } from '@rotp/hud';
import { LocalizedError } from '@app/storage/localized-error';

class HudNotShippableError extends LocalizedError {
  readonly problems: readonly HudShipProblem[];

  constructor(problems: readonly HudShipProblem[]) {
    super(msg('hud-editor:ship.export-off', { count: problems.length }));
    this.problems = problems;
  }
}

export { HudNotShippableError };
