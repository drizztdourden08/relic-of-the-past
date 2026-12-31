/* @layer packages @kind types */
type JsonReason = 'comma' | 'comma-too-many' | 'colon' | 'name' | 'value' | 'after-end';

interface JsonCursor {
  text: string;
  at: number;
  lines: Map<string, number>;
}

interface JsonPlaces {
  lines: ReadonlyMap<string, number>;
  fault: { reason: JsonReason; line: number } | null;
}

export type { JsonCursor, JsonPlaces, JsonReason };
