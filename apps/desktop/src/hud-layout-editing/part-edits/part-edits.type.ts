/* @layer renderer-components @kind types */
import type { HudElement, HudPartSpec } from '@rotp/hud';

type PartUseNode = HudElement & { element: HudPartSpec };

interface PartUsePlace { rootKey: string; useId: string }

type Addresses = ReadonlyMap<string, string>;

type AddressInputs = ReadonlyMap<string, readonly string[]>;

interface MakePartInput { rootKey: string; id: string; name: string }

interface InputRef { part: string; input: string }

export type { Addresses, AddressInputs, InputRef, MakePartInput, PartUseNode, PartUsePlace };
