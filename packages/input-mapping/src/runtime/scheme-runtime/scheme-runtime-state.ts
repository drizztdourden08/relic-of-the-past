/* @layer renderer-lib @kind logic */
import { emptyFunctionMask } from '../../scheme';
import { NO_MAPPINGS } from './scheme-runtime.constants';
import type { SchemeRuntime } from './scheme-runtime.type';

const noMenuListener = (): void => undefined;

const schemeRuntime: SchemeRuntime = {
  scheme: 'classic',
  bindings: null,
  everyBinding: null,
  hasOneItem: false,
  core: null,
  mappings: NO_MAPPINGS,
  assignments: { assignments: {} },
  mapOnSelect: false,
  menuSink: { open: false, capturing: false, reader: null, push: noMenuListener },
  prev: emptyFunctionMask(),
  reseedPrev: false,
  releaseHold: null,
};

export { schemeRuntime };
