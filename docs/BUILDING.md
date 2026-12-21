# Building the Windows packages

The build produces `packaging\out\OrbitPlayer-Setup.exe`,
`packaging\out\OrbitPlayer-Portable.zip` and `packaging\out\SHA256SUMS.txt`.

## Prerequisites (all free)

- Windows 10/11 x64 with Windows PowerShell 5.1 (built in)
- .NET Framework 4.x C# compiler `csc.exe` (built in, under
  `%WINDIR%\Microsoft.NET\Framework64\v4.0.30319`)
- `curl.exe` and `tar.exe` (built into Windows 10/11). 7-Zip is used instead of `tar` if it is on PATH.
- Inno Setup 6.3 or newer (https://jrsoftware.org/isdl.php), only for the installer

No Node.js, Visual Studio or mpv source build is needed: mpv, Node.js, uosc and
thumbfast are downloaded from their official releases, pinned by URL and SHA-256
in `packaging\build.ps1`, and cached in `packaging\.cache`.

## Build

```powershell
powershell -ExecutionPolicy Bypass -File packaging\build.ps1 -Version 1.1.0
# portable zip only:
powershell -ExecutionPolicy Bypass -File packaging\build.ps1 -Version 1.1.0 -SkipInstaller
# explicit Inno Setup compiler:
powershell -ExecutionPolicy Bypass -File packaging\build.ps1 -Iscc "C:\Program Files (x86)\Inno Setup 6\ISCC.exe"
# test-only package (see Test builds below; never release it):
powershell -ExecutionPolicy Bypass -File packaging\build.ps1 -Version 0.2.0-test.1 -TestBuild -NoBuiltinTmdb
```

Use `-WorkSlot <name>` to select a new `packaging\out\work-<name>` staging directory when the default work tree should be preserved.
The build stages everything in its selected work directory, then scans the staged text
files for private gateway addresses, local paths and the developer's own TMDB
credentials. If anything is found, it fails.

## Test builds

`-TestBuild` makes a test-only package in `packaging\out\testbuild` (staged in
`packaging\out\testbuild\work`), so the release output in `packaging\out` is not touched:

- Data folder `%LOCALAPPDATA%\OrbitPlayer-Test`. The launcher refuses to start
  (exit code 86) when its data folder, including one given with `--data-dir=`,
  resolves inside a real data folder: `%LOCALAPPDATA%\OrbitPlayer` or, from the previous product name,
  `%LOCALAPPDATA%\SamOnlineMPV` / `SamOnlineMPV.migrated`. A test build migrates only
  `%LOCALAPPDATA%\SamOnlineMPV-Test` (to `OrbitPlayer-Test`); with `DFX_MIGRATE_ONLY=1` it exits right
  after the migration so tests can compare the copy.
- Its own AppId, mutex (`OrbitPlayer-Test-Running`) and name (the release name
  plus " Test"), so it installs and uninstalls side by side with a release.
- `DFX_TEST_GUARD=1` for every helper: they exit with code 86 when their data or
  cache folder is inside the real data folder.

Release builds clear `DFX_TEST_GUARD` and the indexer's `DFX_INDEX_*` test
settings at launch. Combine `-TestBuild` with `-NoBuiltinTmdb` so no credentials
end up in a throwaway package. Test packages must never be released.

## Built-in TMDB credentials

Packaged builds include the project's TMDB credentials so posters and details work
without any user setup. They are never stored in the source tree. The build reads
them, in this order, from:

1. the environment variables `DFX_TMDB_READ_TOKEN` / `DFX_TMDB_API_KEY`
   (GitHub Actions: repository secrets `TMDB_READ_ACCESS_TOKEN` / `TMDB_API_KEY`);
2. the local, gitignored file `packaging\secrets\tmdb.local.env` with the lines
   `TMDB_READ_ACCESS_TOKEN=...` and `TMDB_API_KEY=...`.

The build verifies them against the TMDB API and stops if they are missing or
rejected. They are compiled into the launcher in obfuscated form (a generated
source file that is deleted right after compiling), and the leak scan fails the
build if any staged text file or built executable contains them in plain text.
Obfuscation only prevents casual discovery: anyone with the executable can still
recover them, so use credentials meant for this application only.
`-NoBuiltinTmdb` builds without them; such builds are for tests only and must not
be released.

## Automatic subtitles

Automatic subtitle retrieval uses the OpenSubtitles API. Set `DFX_` + `OPENSUBTITLES_` + `API_KEY` in the Windows user environment before starting Orbit Player to enable it. The key is read by the local worker and is not included in the package or written to logs. Without a key, playback continues normally and automatic lookup remains inactive.

## Package layout

```
OrbitPlayer.exe          launcher (setup dialog, data location, process lifetime)
README.txt, THIRD_PARTY_NOTICES.txt, licenses\
app\mpv\                   mpv.exe, mpv.com (self-built with the shinchiro recipe)
app\node\                  node.exe
app\dhakaflix\             dhakaflix.lua, helper workers (*.mjs), img2bgra.exe
app\config\                mpv config dir: mpv.conf, input.conf, uosc, thumbfast
portable.flag              portable zip only
```

## Updating a pinned component

Change its URL, file name and SHA-256 in `$Pins` in `packaging\build.ps1`,
update `packaging\THIRD_PARTY_NOTICES.md` and the matching text in
`packaging\licenses`, then rebuild and retest.

The mpv archive has no download URL: it is built locally from the shinchiro recipe
and published, with its corresponding-source archive, on the release page. Copy
`mpv-x86_64-20261217-git-af46702b05.7z` into `packaging\.cache` before building;
the build checks its SHA-256. Any new mpv build needs a new source archive.

## GitHub Actions

`.github/workflows/build-windows.yml` builds both packages on `windows-latest`
when started manually (*Actions > Build Windows packages > Run workflow*) or on
pull requests that touch the player or packaging. It uploads them as workflow
artifacts only; it never creates a release.

## Release checklist (manual, needs approval)

Before the checklist, run the TMDB request-policy tests (local fake TMDB only, see
`docs/TMDB_REQUEST_POLICY.md`): worker policy and limits, zero TMDB requests during
indexing, index refresh and homepage building on a 300,000-entry synthetic gateway,
the player's request context in the real GUI, and the worker exiting when its player
closes or crashes. Each test counts requests on both the fake server and the worker.

1. A GPL-compatible project licence is in `LICENSE`.
2. Packages are tested on a clean Windows 11 machine (install, first-run
   setup, playback, upgrade from the previous version, uninstall with Keep and
   with Delete; portable extract/run/delete). Never release a `-TestBuild` or
   `-NoBuiltinTmdb` package.
3. The mpv binary archive and its corresponding-source archive
   (`orbit-mpv-<date>-<commit>-source.tar.xz`, see THIRD_PARTY_NOTICES) are attached to the release.
4. `SHA256SUMS.txt` is published with the packages.
5. The build log shows "built-in TMDB credentials verified", and posters and
   details work on a fresh installation without entering any credentials.
