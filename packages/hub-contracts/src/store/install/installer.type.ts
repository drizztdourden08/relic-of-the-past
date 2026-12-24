/* @layer shared-store @kind types */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { Container } from '../types';

type InstallPhase = 'download' | 'verify' | 'unpack';

type InstallProgress = { phase: InstallPhase; done: number; total: number | null };

type InstallOutcome = {
  installedName: string;
  ownName?: string;
};

type PackInstaller = {
  container: Container;
  install: (bytes: Uint8Array, files: FileStore, onProgress: (p: InstallProgress) => void) => Promise<InstallOutcome>;
  uninstall: (installedName: string, files: FileStore) => Promise<void>;
  settleName?: (installedName: string, ownName: string, files: FileStore) => Promise<string>;
};

type FolderPackActions = {
  importPack: (files: FileStore, bytes: Uint8Array) => Promise<{ id: string }>;
  removePack: (files: FileStore, id: string) => Promise<void>;
};

export type { FolderPackActions, InstallProgress, PackInstaller };
