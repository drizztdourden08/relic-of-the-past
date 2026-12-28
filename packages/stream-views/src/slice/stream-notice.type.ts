/* @layer shared-types @kind types */
interface StreamNoticePart { text: string; tone?: string }

interface StreamNotice { id: string; kind: string; text: string; parts: readonly StreamNoticePart[] }

export type { StreamNotice, StreamNoticePart };
