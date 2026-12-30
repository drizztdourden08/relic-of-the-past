/* @layer tooling-scripts @kind script */
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const log = (msg) => console.log(`\x1b[36m[deploy]\x1b[0m ${msg}`);
const warn = (msg) => console.warn(`\x1b[33m[deploy]\x1b[0m ${msg}`);
const fail = (msg) => {
  console.error(`\x1b[31m[deploy] ${msg}\x1b[0m`);
  process.exit(1);
};

const run = (file, args, opts = {}) => execFileSync(file, args, { stdio: 'inherit', windowsHide: true, ...opts });
const capture = (file, args, opts = {}) => execFileSync(file, args, { encoding: 'utf8', windowsHide: true, ...opts }).trim();

const runAllowingFailure = (file, args, opts = {}) => {
  try {
    run(file, args, opts);
    return true;
  } catch {
    return false;
  }
};

const captureOrNull = (file, args, opts = {}) => {
  try {
    return capture(file, args, opts);
  } catch {
    return null;
  }
};

const sleep = (ms) => {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
};

// Reads the command line before a script does anything. --help prints and ends, an argument nobody knows ends too.
const readArgs = (options, help) => {
  const args = process.argv.slice(2).filter((arg, at) => at > 0 || arg !== '--');
  try {
    const { values } = parseArgs({ args, options: { ...options, help: { type: 'boolean', short: 'h' } } });
    if (!values.help) return values;
  } catch (error) {
    fail(`${error.message}\n${help}`);
  }
  console.log(help);
  return process.exit(0);
};

export { log, warn, fail, run, capture, runAllowingFailure, captureOrNull, readArgs, sleep };
