/* @layer packages @kind types */
interface TrialStop { hook: string; text: string; line: number | null }

interface Trial { steps: number; stop: TrialStop | null }

export type { Trial, TrialStop };
