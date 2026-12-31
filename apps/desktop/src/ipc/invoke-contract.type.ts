/* @layer shared-types @kind types */
import type { MsuInvokeContract } from './msu-contract';
import type { FfmpegInvokeContract } from './ffmpeg-contract.type';
import type { SanctuaryInvokeContract } from './sanctuary-contract.type';
import type { HubInvokeContract } from './hub-contract.type';
import type { StoreInvokeContract } from './store-contract.type';
import type { DocumentsInvokeContract } from './documents-contract.type';
import type { LanInvokeContract } from './lan-contract.type';
import type { StreamViewsInvokeContract } from './stream-views-contract.type';
import type { PlayViewInvokeContract } from './play-view-contract.type';
import type { DevToolsInvokeContract } from './invoke/dev-tools-invoke-contract.type';
import type { ScreenEditorInvokeContract } from './invoke/screen-editor-invoke-contract.type';
import type { BxelInvokeContract } from './bxel-contract.type';
import type { BuildCodeInvokeContract } from './build-code-contract.type';
import type { RaceKeysInvokeContract } from './race-keys-contract.type';
import type { HomeLinkInvokeContract } from './home-link-contract.type';
import type { ModsInvokeContract } from './mods-contract.type';

interface InvokeContract extends
  DevToolsInvokeContract, ScreenEditorInvokeContract, MsuInvokeContract,
  FfmpegInvokeContract, SanctuaryInvokeContract, HubInvokeContract, StoreInvokeContract, LanInvokeContract,
  DocumentsInvokeContract, StreamViewsInvokeContract, BxelInvokeContract, PlayViewInvokeContract, BuildCodeInvokeContract,
  RaceKeysInvokeContract, HomeLinkInvokeContract, ModsInvokeContract {}

export type { InvokeContract };
