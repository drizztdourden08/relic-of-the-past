/* @layer shared-game @kind barrel */
export { applyConversion } from './apply-conversion';
export type { ConversionPlan, ConversionResult, MatchReason, NameMatch } from './convert.type';
export { inlineName } from './inline-name';
export { linkForPacks } from './link-for-packs';
export { namesInDialogue } from './names-in-dialogue';
export { planConversion } from './plan-conversion';
export { renamedSince, undoTextChange } from './undo';
export type { NamedText, TextChange } from './undo';
