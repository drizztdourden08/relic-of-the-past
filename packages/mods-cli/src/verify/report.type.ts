/* @layer packages @kind types */
interface Report { errors: number; findings: { file: string; line?: number; wrong: string; problem: { kind: string } }[] }

export type { Report };
