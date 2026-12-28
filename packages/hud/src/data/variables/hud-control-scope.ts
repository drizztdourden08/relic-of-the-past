/* @layer shared-hud @kind logic */
const hudControlScope = (scope: Readonly<Record<string, number>>, slot: number): Record<string, number> => ({
  slot,
  filled: scope[`slot_${slot}_filled`] ?? 0,
  action: scope[`slot_${slot}_action`] ?? 0,
  amount: scope[`slot_${slot}_amount`] ?? 0,
  has_amount: scope[`slot_${slot}_has_amount`] ?? 0,
  side: scope[`slot_${slot}_side`] ?? 0,
  pressed: scope.pressed_slot === slot ? 1 : 0,
});

export { hudControlScope };
