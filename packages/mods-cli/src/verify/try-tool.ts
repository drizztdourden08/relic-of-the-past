/* @layer packages @kind logic */
import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { promisify } from 'node:util';
import type { WaitingMod } from './waiting-mod.type';

const run = promisify(execFile);

interface Report { errors: number; findings: { file: string; line?: number; wrong: string; problem: { kind: string } }[] }

const faultsOf = (report: Report, expected: readonly string[]): string[] => [
  ...report.findings.filter(({ problem }) => !expected.includes(problem.kind)).map(({ file, line, wrong }) => `${file}:${line ?? ''} ${wrong}`),
  ...expected.filter((kind) => !report.findings.some(({ problem }) => problem.kind === kind)).map((kind) => `The expected finding "${kind}" did not come.`),
];

const checked = async (tool: string, path: string): Promise<Report> => {
  const { stdout } = await run(process.execPath, [tool, 'check', path, '--json']).catch((error: { stdout?: string }) => ({ stdout: error.stdout ?? '' }));
  return JSON.parse(stdout) as Report;
};

const tryMod = async (tool: string, { folder, expected, isWhole }: WaitingMod): Promise<string[]> => {
  const report = await checked(tool, folder);
  const faults = faultsOf(report, expected);
  if (report.errors > 0) return faults;
  if (!isWhole) {
    await run(process.execPath, [tool, 'pack', folder, '--out', join(folder, '.one.rmod')]);
    return faults;
  }
  const [one, other] = [join(folder, '.one.rmod'), join(folder, '.other.rmod')];
  await run(process.execPath, [tool, 'pack', folder, '--out', one]);
  await run(process.execPath, [tool, 'pack', folder, '--out', other]);
  const isSame = readFileSync(one).equals(readFileSync(other));
  return [...faults, ...(isSame ? [] : ['Packed twice, it gave two different files.']), ...faultsOf(await checked(tool, one), expected)];
};

export { run, tryMod };
