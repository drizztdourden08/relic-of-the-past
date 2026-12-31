/* @layer packages @kind types */
import type { FileStore } from '@drizztdourden08/brock-core';

type PackPutter = (files: FileStore, id: string, bytes: Uint8Array) => Promise<string>;

type PackDropper = (files: FileStore, id: string) => Promise<unknown>;

export type { PackDropper, PackPutter };
