/* @layer renderer-hud @kind types */
interface MarkPath { path: string; fill?: 'mark' | 'edge'; line?: 'mark' | 'edge'; width?: number }

interface MarkInk { mark: string; edge: string }

export type { MarkInk, MarkPath };
