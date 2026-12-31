/* @layer packages @kind types */
interface TextFile {
  language: string;
  file: string;
  text: string;
  values: Readonly<Record<string, unknown>> | null;
}

export type { TextFile };
