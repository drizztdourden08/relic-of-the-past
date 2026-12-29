/* @layer electron-main @kind types */
import type { WebContents } from 'electron';
import type { ServerStatus, StreamViewsSettings } from '@rotp/stream-views';
import type { forkServer } from './fork-server';

interface HostDeps {
  settingsFile: string;
  port: number;
  pageRoots: readonly string[];
  devServer: string | null;
  spritesRoot: string;
  allowNetwork: boolean;
  soundLabel: () => string;
  onStatus: (status: ServerStatus) => void;
  onSettings: (settings: StreamViewsSettings) => void;
  log: (message: string, level?: 'info' | 'warn' | 'error') => void;
}

interface ForkHooks { onStatus: (status: ServerStatus) => void; onExit: () => void }

type ServerChild = ReturnType<typeof forkServer>;

interface FeedRequest { sender: WebContents; spriteFolder: string | null }

interface StreamViewsHost {
  start: () => Promise<void>;
  getSettings: () => Promise<StreamViewsSettings>;
  saveSettings: (raw: unknown) => Promise<StreamViewsSettings>;
  newKey: () => Promise<StreamViewsSettings>;
  status: () => ServerStatus;
  connectFeed: (request: FeedRequest) => boolean;
  stop: () => void;
}

export type { FeedRequest, ForkHooks, HostDeps, ServerChild, StreamViewsHost };
