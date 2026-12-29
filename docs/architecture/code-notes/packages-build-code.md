<!-- @layer docs @kind doc -->
# Code notes: packages/build-code

Facts about `packages/build-code` that the code cannot say on its own. Each heading names a file or folder by its path from the repository root.

## packages/build-code/src/hash/build-hash.ts

- The input is a list with one line per file, `<sha256>  <path>`, sorted by path. It is the format of `sha256sum`, so anybody can compute the hash without the app: run `sha256sum` over the files, sort by path, and hash the list.
- The code people read is `shortCode` of that hash, the same twelve letters as a run code. The full hash is what the app compares.

## packages/build-code/src/node/list-program-files.ts

- On a computer the program is the whole `resources` folder of the installed app: `app.asar` (main, preload, renderer, workers, the WASM core), `app.asar.unpacked` (native modules) and the helper files. A file added to the folder changes the hash as much as an edited one.
- `app.asar` is read as one file. The app must pass the `original-fs` of Electron, because its normal `fs` shows an asar as a folder.
- Two files at the top of the folder are left out: `app-update.yml` and `package-type`. electron-builder writes them for some package forms, so the Debian package has them and the AppImage does not. They hold no code.
- The Electron runtime beside the folder (the executable, its libraries, the locales) is not part of the hash. Neither are settings and user data, which live elsewhere.
- On Android the program is the installed APK. `ProgramFilesPlugin.java` hashes it, and Android keeps the file as it was downloaded, so the list holds the one line of `base.apk`.

## packages/build-code/src/node/answer-build-challenge.ts

- The hash follows the recipe of `rangesProofOf` in the lobby protocol, so the server and the app get the same one. The published protocol 1.6.0 does not export it yet; `ranges-proof-of.ts` is the same recipe and goes away with 1.6.1. A signature of a lobby message and a build answer can never be mistaken for each other, because both start with their own kind.
- A file must be named exactly as the hash list names it. The name is looked up in that list and never resolved as a path, so nothing outside the program can be asked for.
- At most 16 ranges of 1 MB for one question, the limits of the protocol.

## packages/build-code/src/official/

- Each release carries one list per system: `builds-windows.json`, `builds-macos.json`, `builds-linux.json` and `builds-android.json`. The app downloads only the list of the version it asks about. Nothing about the player is sent.
- A list can hold several hashes for one system, one per package form that differs.
- A list that was read once is kept, so an official build is known offline from then on. A hash that is not in the kept list asks again, once per start.
- A version without a list stays "not checked yet". A release from before the lists has none, and so has an own build with a version number that was never released.

## packages/build-code/src/cli/write-build-list.ts

- The release workflow runs it on the packaged files, before they are uploaded: `pnpm --filter @rotp/build-code write-list <out folder> <version> <packaged folder or apk>`. Every folder below the given ones that holds an `app.asar` is taken for a program.
- The desktop jobs attest the list with the same action and the same rights as the Archipelago world. `gh attestation verify builds-windows.json --repo drizztdourden08/relic-of-the-past` checks it. The Android job has no right to attest.

## What the build code does not prove

A changed program can also change what it shows and what it answers. The code helps honest players see that they run the same build. It is no proof against somebody who edits the app.
