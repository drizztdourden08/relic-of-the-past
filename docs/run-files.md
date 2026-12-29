<!-- @layer docs @kind doc -->
# Run Files and the Run Code

A run file is one run of the timer, written as text. The run code is twelve characters that stand for
everything in that file. A player shows the code on screen at the end of a run. Anybody who later gets
the file can work the code out again and compare the two.

The code shows that a file was not changed after the run. It does not show how the run was played, and
the app never calls a run verified.

## Saving and checking a file

- A finished or given-up run has **Save run file** under the timer widget.
- The Runs list on the Home tab of a profile has the same button on every run.
- Beside that list, **Check a run** opens a file, says whether it adds up, shows its code, both times and
  its marks, and compares the code with one you type in. The file is read on your computer and sent nowhere.
  It also names the build the run was played in, and says whether that is an official one. For that the app
  downloads the public list of builds of that version from the release page.

A typed code is compared without dashes or spaces and in any letter case. The letter O counts as zero,
and the letters I and L count as one.

## What the file holds

The file is JSON with three fields: `kind` is `rotp-run`, `v` is `1`, and `run` is the record.

| Field of `run` | What it is |
|---|---|
| `id`, `slot` | The id of the run and the save file (0 to 2) it belongs to |
| `status` | `running`, `break`, `finished` or `given-up` |
| `setup` | What the run started with: `app` and `core` versions, `romSha1`, `vanillaSafe`, the randomizer `options` and `seed`, the split list in `splits`, and the `rules` of the profile |
| `realMs`, `frames` | Real time in milliseconds without penalties, and the frames the game ran |
| `penaltyMs` | The sum of the state load penalties, added to both clocks when they are shown |
| `sittings` | One entry per sitting, with the time it started and ended |
| `counts` | Deaths, save and quits, resets, states saved and states loaded |
| `marks` | What makes the run differ from a plain one, such as `states`, `turbo` or `cheats` |
| `taken` | The split times: the split id, the real time, the frames and the penalty at that moment |
| `log` | The events of the run in order, each with its `link` |
| `code` | The run code, set when the run is finished |

The file holds no player, slot or profile name.

Game time is `frames * 1000 / 60.0988`, rounded to a whole millisecond. The time shown for either clock
is that clock plus `penaltyMs`.

## Working the code out again

Every step uses the same plain text form of a value, called the canonical form here: JSON with no
spaces, the keys of every object sorted by their code units, fields without a value left out, and
arrays kept in order. A hash is SHA-256 over the UTF-8 bytes of a text, written as 64 lowercase hex digits.

1. The first link is the hash of the canonical form of `run.setup`.
2. For each entry of `run.log`, in order, the link is the hash of the link before it, a line feed, and the
   canonical form of `{ kind, detail, realMs, frames }` of the entry. It must equal the `link` of the entry.
3. The code comes from the last link. Take its first 15 hex digits as one number, write that number with
   12 digits in base 32 using the alphabet `0123456789ABCDEFGHJKMNPQRSTVWXYZ`, and put a hyphen after the
   fourth and the eighth digit.

```text
link[0] = sha256(canonical(run.setup))
link[n] = sha256(link[n - 1] + "\n" + canonical({ kind, detail, realMs, frames }))
code    = base32(first 15 hex digits of the last link), as XXXX-XXXX-XXXX
```

A file adds up when all of this holds:

- Every link in the log equals the one worked out in step 2.
- The last entry has the kind `finish`, the run has the status `finished`, and `realMs` and `frames` of that
  entry equal those of the run.
- The `detail` of the finish entry equals the canonical form of
  `{ counts, penaltyMs, marks, taken, sittings }`, with the marks sorted and `sittings` as the number of sittings.
- `run.code` equals the code of step 3.
- Every split time in `taken` has a `split` entry in the log with the same id, real time and frames.
- Every mark except `started-late` has a `mark` entry in the log.

Because each link holds the one before it, a change to the setup or to any event changes every later
link and the code. A change to the totals, the counters, the marks or the split times breaks the finish entry.

The chain holds no secret. Somebody who rebuilds every link by this method gets a file that adds up, with
another code. That is why the code is shown on screen at the end of the run: the code in the video is the
one that counts, and the file has to match it.

## The build code

The app works out a hash of its own program files, and the first twelve characters of it, written like a
run code, are its build code. About shows it, and copies the full hash. A run keeps it as an entry of its
log with the kind `build`, whose `detail` holds the `version`, the `system` and the `hash`. A run that goes on
in another build gets a second entry. A `hash` of null is a development build.

A release carries the hashes of its own packages, one list per system, such as `builds-windows.json`. A
build is official when its hash is in the list of its version. Releases from before the build code have no list.

| The app says | What it means |
|---|---|
| Official build | The hash is in the list of that version |
| Changed or own build | There is a list, and the hash is not in it |
| Development build | The app was started from its source |
| Not checked yet | There was no connection, or that version has no list |

A changed program can also change what it says about itself, and what it writes into a run file. The build
code helps honest players see that they run the same build. It is no proof against somebody who edits the app.

## The seed code

A randomizer run also has a seed code. It is the same twelve characters, made from the hash of the
canonical form of `{ seed, options }` taken from `run.setup`. Two players with the same seed code play
the same seed with the same options.

> The method is `packages/run-record/src/code/`: `checkRun` checks a record, `checkRunFile` a file text,
> `sameCode` compares a typed code. The page that shows the result is `packages/design/src/run/CheckRun/`.
