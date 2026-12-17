# Orbit Player 1.0.0 - Final readiness report

Date: 2026-12-17. Version: **1.0.0**. Status: **published** as the public GitHub release `v1.0.0`
(https://github.com/queenhunter/orbit-player/releases/tag/v1.0.0, 2026-12-17 08:49 UTC). This report was updated
after publication (documentation only); the release and its assets were not changed.

All times are local (+06). All test logs and screenshots are kept in the local test area, outside the repository.

## 1. Repository state

| Item | State |
|---|---|
| Release history | `7ec5173` Merge GitHub initial commit of queenhunter/orbit-player (parents `298ade1`, `8d4fa9a`) <- `298ade1` Release Orbit Player 1.0.0 <- `b51e1a3` Docs: screenshot gallery and packaged user guide <- `45213fa` Orbit Player app <- `f033ca8` Initial commit |
| Release commit `298ade1` | `LICENSE` (new), `README.md`, `docs/BUILDING.md`, `docs/LICENSING_AUDIT.md`, `packaging/THIRD_PARTY_NOTICES.md`, `packaging/build.ps1`, `shared/about/about.json`, `packaging/licenses/ziggy-dep-*.txt` (3, new), `packaging/licenses/uosc-icons-Material-Icons-Apache-2.0.txt` (new), this report (new) |
| Tag | `v1.0.0` on `7ec5173fe1595053693abde9ac99efbdacc0edd6`; the merge changed no project file (its tree is identical to `298ade1`) |
| Untracked, intentionally excluded | `dhakaflix-mpv/launch-dhakaflix-mpv.bat` (development only), `docs/ORBIT_PLAYER_CURRENT_STATE_AUDIT.md` (stale) |
| Upstream `mpv/` | Separate clone, `master` at `412645e6e2ce`, 0 changes, ignored by this repository |
| Repository | `origin` = `https://github.com/queenhunter/orbit-player` (public), matching the README and About links. It is a separate repository created on 2026-12-16 with an auto-generated initial commit (`8d4fa9a`, a 2-line README), which was merged with `--allow-unrelated-histories`, keeping both histories and the project's README unchanged; pushed without force. The earlier `samonline-mpv-player` repository is no longer reachable. |
| Release | `v1.0.0`, full public release marked Latest, 4 assets (section 2 and section 3); each was downloaded again after publication and its SHA-256 matched |

## 2. Release artifacts (`packaging/out/`)

| File | Bytes | SHA-256 |
|---|---|---|
| `OrbitPlayer-Setup.exe` | 72,255,661 | `2D6BBB939BE50510B2FC6B46481AC062589A06E1018647EA28DD39DE1E4B58D8` |
| `OrbitPlayer-Portable.zip` | 99,055,334 | `34B31EA58B08DE49CA004AA2D5CE818293144C1D81256F4249F53E510272BF58` |
| `SHA256SUMS.txt` | 181 | `93FF926D8CE9679106D3D3D8A70EA1BF4DE0DA4EBD62CCB07B6BA2C8F1839B66` |

`SHA256SUMS.txt` lists the installer and ZIP hashes above; both were re-hashed after the smoke test and are
unchanged.

Build: `packaging\build.ps1`, version `1.0.0`, with `-ArchiveExisting`, 2026-12-17 12:31-12:32. Build log:
- 3 existing artifacts archived to `out\archive\20261217-123127\` (see below).
- Built-in TMDB credentials verified with TMDB.
- `release build: no default gateway is compiled in`; the first-run screen starts with an empty Gateway URL field.
- README.txt: user guide with 13 screenshot lines removed.
- Private-data scan: `clean (2 credential values and 2 gateway values checked)`.
- ZIP 94.5 MB, installer 68.9 MB.

Archived release candidate (moved, not deleted; hashes verified identical to the pre-build values and listed in
`ARCHIVED-SHA256.txt`):

| File | Bytes | SHA-256 |
|---|---|---|
| `OrbitPlayer-Portable.zip` (rc.1) | 90,066,730 | `42A6CE65B705B0FD3335CF331CB0D64E17634F0B04CF58745611C268A2027DDE` |
| `OrbitPlayer-Setup.exe` (rc.1) | 65,091,545 | `E11A35626CECBCDDCC80CF974705671850C1254E7622313967193759E7F9F550` |
| `SHA256SUMS.txt` (rc.1) | 181 | `C4435B98DE99B6C5C25A4CADCC54C33A55F1BA38D55A7DDE084A60E55BFB1219` |

Also in `packaging/out/`, unchanged and not for release: `readme_preview.html`, `README.template.md`, an old
`*-MPV-Portable.zip`, `test/` and `work/` folders, and `testbuild/` (test build `0.3.0-test.1` with the private
gateway compiled in: **never distribute**).

## 3. Bundled mpv and its corresponding source

- **Version:** mpv `v0.42.0-289-gaf46702b0` with FFmpeg `N-130108-ga969c0ca8`, Windows x86_64, built for Orbit
  Player on 2026-12-17 from pinned sources with the shinchiro/mpv-winbuild-cmake recipe (commit
  `75033c1e5b207aee88d0c44a5839331ba64dfb5d`) and its GCC/mingw-w64 toolchain; libraries statically linked.
- **Binary:** `app\mpv\mpv.exe`, 145,319,965 bytes, SHA-256
  `B4E0B8AF9D6E87CDF268637D5EBEB894DB965794E7A34161050817688414E931`. It replaces the previous unpinned shinchiro
  build (`v0.42.0-269-gafd386480`, `96339A38...`), for which corresponding source could not be assembled.
- **Build changes:** two build-configuration fixes only (ngtcp2 and curl configure checks, GNU ld link order); no
  source code was changed. The upstream `mpv/` clone in this repository was not used or modified.
- **Corresponding source archive:** `orbit-mpv-20261217-af46702b05-source.tar.xz`, 483,780,296 bytes, SHA-256
  `26a8967ac13332c880c0af11b7af2745e74feda758fdc482cd50522fe3843177` (matches `packaging/THIRD_PARTY_NOTICES.md`).
  - Listed with the mpv binary archive (39,995,103 bytes, SHA-256
    `ffa42ed903a77d7886130ff1d1f72fe7ddd701e49b51c460996c06bd620871d8`) in the build's own `SHA256SUMS.txt`; both
    hashes re-verified.
  - Integrity: a full archive listing read 59,042 entries with exit code 0.
  - Backup: a verified copy is kept on a second physical disk (SHA-256 identical; original not moved or modified).
  - Both copies are outside the repository. **The archive must be published on the same release page as every
    download that contains this `mpv.exe`.**

## 4. Smoke test of the 1.0.0 installer (2026-12-17 12:35-12:44)

Isolation: install folder in the local test area; app data in a separate `--data-dir` folder in the test area, so
migration never ran. The real `%LOCALAPPDATA%\OrbitPlayer` and `%LOCALAPPDATA%\SamOnlineMPV` folders were not
used, read or checked. The existing `Orbit Player Test` installation was not touched. Live gateway and media
servers, real content.

| # | Step | Result |
|---|---|---|
| 1 | Silent per-user install (`/CURRENTUSER`, custom folder, log) | **PASS**: `Installation process succeeded`, no restart. HKCU uninstall entry `Orbit Player` / `1.0.0`, AppId `{6C1E2B8A-4F3D-4C7E-9A51-3B0D7E2F9C41}` (separate from `Orbit Player Test`). |
| 2 | Launch and first-run setup | **PASS**: Welcome screen shown; gateway URL entered; *Test connection* reported `Gateway: reachable (HTTP 200, 56 links)`; *Save and launch* opened the library. The empty Gateway URL field at start is stated by the build log but was not visually captured in this run. |
| 3 | Homepage | **PASS**: Recently Added grid with real TMDB/server posters; Home, Movies, TV Series, Anime, quality/audio/type filters, Search, Continue Watching, Bookmarks, Gateway and Settings present. |
| 4 | Gateway connection | **PASS**: catalog and search index built from the live gateway (search index about 143 MB in the isolated data folder). |
| 5 | Movie playback | **PASS**: a real movie from the live server played inside the Orbit Player window with the picture visible (screenshot). |
| 6 | Seeking | **PASS**: three Shift+Right presses (30 s each) jumped to a later scene; playback and subtitles continued. Exact position not measured (release builds expose no IPC pipe). |
| 7 | Back to library | **PASS**: Backspace returned to the library; Continue Watching showed 1 entry. |
| 8 | Shutdown | **PASS**: closing the window ended all 5 app processes (launcher, mpv, 3 Node workers) within 2 s. |

Package scan of the extracted ZIP (74 files, positive controls passed): no bundled user data or cache files, no
gateway value. Findings are string constants in unmodified third-party binaries: `mpv.exe` PEM label constants
(`-----BEGIN ... PRIVATE KEY-----`, no key material) and two bare `J:\` / `J:/` strings with no further path;
`ziggy-windows.exe` upstream Go module paths; `node.exe` inspector/V8 loopback URLs.

## 5. Not run for 1.0.0

- **Uninstall: not run** (owner decision). The uninstaller checks whether the real data folders exist, which is
  outside the data-safety rule for this pass. By code review (`packaging/installer.iss`), a silent uninstall exits
  before any deletion and keeps all data; an interactive uninstall asks, defaults to keeping data and needs a second
  confirmation to delete. Uninstall was last verified on the release candidate (section 8), not on 1.0.0.
- **t17, t22a, t22b: not run on the new mpv binary** (`B4E0B8AF...`). Their last passes used the previous mpv
  (`96339A38...`).
- **t21: full suite not rerun** (see section 8.3).
- Also not run on 1.0.0: t16, t18, t20, t24, t25; series episodes and next-episode navigation; subtitle and audio
  track selection; interactive install; About window version; SmartScreen behaviour; a reflection check of the
  compiled launcher (the build log and package scan are the only evidence that no gateway is compiled in).

## 6. Gateway hardening and build safeguards (`packaging/build.ps1`, approved)

`packaging/secrets/gateway.local.env` (gitignored, never packaged) holds a private-range gateway address used only
by test builds.

1. **Release builds never compile a gateway.** Every build without `-TestBuild` forces `-NoDefaultGateway`; test
   builds use `DFX_DEFAULT_GATEWAY_URL`, then the secrets file.
2. **Gateway leak check.** Build step 5 checks the gateway from the environment, the secrets file and the compiled
   value in every build: the URL, its host:port and its bare host, in staged text files and in the launcher binaries
   (ASCII and UTF-16, case-insensitive). Values are compared, never printed. In the 1.0.0 build it checked 2 gateway
   values and reported clean.
3. **Artifact overwrite guard.** The build stops before changing anything if a release ZIP, installer or
   `SHA256SUMS.txt` already exists. With `-ArchiveExisting` it moves them (never deletes) to
   `out\archive\<time>\` with a SHA-256 list and verifies each move. In the 1.0.0 build it archived the 3 rc.1 files
   with matching hashes.

Both safeguards also passed 35/35 unit and scratch-folder checks before the build.

## 7. Licensing

- **Orbit Player: GPL-3.0-or-later** (owner decision): `LICENSE` added; `about.json` and README updated.
- **mpv as distributed: GPL-3.0-or-later** (mpv is GPL-2.0-or-later; its FFmpeg is configured with
  `--enable-gpl --enable-version3`, without `--enable-nonfree`). Corresponding source: section 3.
- ziggy's compiled Go dependencies (atotto/clipboard BSD-3-Clause, pkg/browser BSD-2-Clause, golang.org/x/sys
  BSD-3-Clause) and uosc's Material Icons font (Apache-2.0): licence texts in `packaging/licenses/`, shipped in the
  package. Other components as listed in `packaging/THIRD_PARTY_NOTICES.md`.

## 8. Release-candidate history

### 8.1 Builds

| When | Build | Result |
|---|---|---|
| 2026-12-16 23:59 | `1.0.0-rc.1` with `-NoDefaultGateway` | Original rc.1 (ZIP `04EAA209...`, Setup `109F07C2...`). **Overwritten at 05:04-05:05 without a backup; lost.** |
| 2026-12-17 05:04-05:05 | `1.0.0-rc.1` rebuilt after the release-build hardening | Second build with the same label; now archived (section 2). |
| 2026-12-17 12:31-12:32 | `1.0.0` | The release files in section 2. |

### 8.2 Release-candidate evidence (previous mpv binary)

- Second rc.1 build, re-verified 10:41-10:56: release launcher `BuiltinGateway.G` 0 bytes by reflection (test-build
  positive control 19 bytes); isolated silent install and silent uninstall passed (entry, Start Menu folder and
  install folder removed); installed files identical to the ZIP; t17 23/23, t22a 31/31, t22b 31/31 against the
  installed release (t22a/t22b first runs failed only because a local test helper used the test-build window filter;
  fixed in the helper, rerun passed).
- Original rc.1: t17 23/23, t22a 31/31, t22b 31/31, t24 46/46, t25 19/19, t16 40/40; silent install and uninstall
  passed with data folders unchanged.

### 8.3 Installer and migration tests on the test build (t21)

t21 installs the test build (`Orbit Player Test`, own AppId, data folders `OrbitPlayer-Test`/`SamOnlineMPV-Test`)
and exercises fresh install, upgrade from the previous product, migration (still running, unreadable file,
interrupted copy, nothing to migrate, both folders present), the test build's refusal of real data folders,
headless playback of the migrated index, uninstall with Keep my data, and reinstall.

| Run | Scope | Result |
|---|---|---|
| 2026-12-17 05:02 | Full suite, 21a-21l | **55 PASS / 3 FAIL** |
| 2026-12-17 05:07 | Partial rerun, 21a-21c only | 26/26 PASS |

Failures in the 05:02 run, verbatim:
- `21a: uninstall entry 'Orbit Player Test' 0.3.0-test.1, publisher Orbit Player` - found `Orbit Player Test / 0.1.0 / Orbit Player`.
- `21b: the same uninstall entry is now 'Orbit Player Test' 0.3.0-test.1` - found `Orbit Player Test 0.1.0`.
- `21c: dialog 'still running' shown and answered` - `ui exit 5`.

Likely cause of 21a/21b (timing evidence, not a confirmed diagnosis): the full run ended at 05:02:50, but the
current test-build installer was written at 05:05:46, so the run most likely installed an earlier test build. The
cause of 21c is not established. 21d-21l were not rerun, so the partial rerun does not clear the full suite.

**Known limitation (not resolved for 1.0.0, by owner decision).** The full suite cannot run without reading the real
data folder or replacing the existing test installation:
- t21 reads the real `%LOCALAPPDATA%\SamOnlineMPV` folder (seeding, comparison and before/after hash checks).
- The launcher resolves its data and legacy folders through the Windows known folder (`LocalApplicationData`), not
  the `LOCALAPPDATA` variable, and migrates only in the default installed location.
- Every test build uses the same AppId and name (`Orbit Player Test`); t21 uninstalls a registered test install in
  its preflight and needs the legacy `-Test` folder to be absent.

Migration from the previous product is therefore covered only by the earlier runs and the owner's first-run test.

## 9. Known limitations and risks

1. Uninstall not tested on 1.0.0 (section 5).
2. t17/t22a/t22b not run on the new mpv binary; live playback and seeking on it are verified only by the smoke test.
3. t21 incomplete, with the isolation limitation in section 8.3; migration from SamOnlineMPV is not tested on 1.0.0.
   Users upgrading should back up `%LOCALAPPDATA%\SamOnlineMPV` first.
4. The corresponding source archive is published with the `v1.0.0` release (section 3); any future release that
   contains this or another `mpv.exe` must publish its matching source archive too.
5. No code signing: Windows SmartScreen warnings on download and first launch.
6. TMDB credentials are obfuscated in the launcher, not secret (recoverable).
7. The test build `0.3.0-test.1` and the local `Orbit Player Test` install contain the private gateway: never
   distribute.
8. Two different builds carried the `1.0.0-rc.1` label; the original is lost. 1.0.0 is a separate, later build.
9. Stale non-release files remain in `packaging/out/`; the gitignored secrets gateway file remains for test builds.
10. Git reports LF-to-CRLF line-ending conversion for the changed files (no content effect).

## 10. Owner tests recommended

1. Series episode, next episode, subtitle and audio-track selection through the live gateway.
2. Interactive install and uninstall (keep/delete data prompt).
3. First-run migration from `SamOnlineMPV` - **back up `%LOCALAPPDATA%\SamOnlineMPV` first.**
4. About window shows `1.0.0`.
5. SmartScreen behaviour on a downloaded copy.
