/* @layer renderer-components @kind types */
type PackReadReason =
  | 'character-damaged' | 'tracks-missing' | 'tracks-too-large' | 'tracks-unreadable' | 'file-missing' | 'file-too-large';

export type { PackReadReason };
