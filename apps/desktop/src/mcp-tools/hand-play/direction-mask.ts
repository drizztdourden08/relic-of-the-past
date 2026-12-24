/* @layer renderer-app @kind logic */
import { buttonBit } from '@app/boot/input-script/button-bit';

const buttonMask = (...names: string[]): number => names.reduce((mask, name) => mask | (buttonBit(name) ?? 0), 0);

export { buttonMask };
