# Licensing audit (pre-release, not legal advice)

Updated 2026-12-17. **Status: both owner decisions made and applied** (project licence GPL-3.0-or-later; mpv built
locally with a corresponding-source archive). Earlier findings are kept below for the record.
Everything below was checked against the shipped files or the pinned upstream records, unless it is marked *unverified*.

## 1. What a release ships

These come from the staged package (`packaging/out/.../OrbitPlayer`):

| Shipped file(s) | Component | Version / pin | Licence | Evidence |
|---|---|---|---|---|
| `app/mpv/mpv.exe`, `mpv.com`, `mpv/fonts.conf` | mpv, with FFmpeg, libplacebo and the other recipe libraries linked statically | mpv `v0.42.0-289-gaf46702b0`; FFmpeg `N-130108-ga969c0ca8`. Built locally on 2026-12-17 from recipe commit `75033c1e5b207aee88d0c44a5839331ba64dfb5d` (GCC/mingw-w64). Archive SHA-256 is pinned in `build.ps1`. | **GPL-3.0-or-later** (effective, see section 2) | `mpv --version`; the generated FFmpeg configure command (`--enable-gpl --enable-version3`, no `--enable-nonfree`) in the source archive |
| `app/config/scripts/uosc/**`, `app/config/fonts/uosc_*.{otf,ttf}`, `app/config/script-opts/uosc.conf` | uosc | 5.12.0 (zip SHA-256 pinned) | LGPL-2.1 | upstream `LICENSE.LGPL` |
| `app/config/scripts/uosc/bin/ziggy-windows.exe` | uosc helper (Go, built with go1.23.1) | from the uosc 5.12.0 zip | LGPL-2.1. Go dependencies compiled in (embedded module list): atotto/clipboard v0.1.4 (BSD-3-Clause), pkg/browser v0.0.0-20240102092130-5ac0b6a4141c (BSD-2-Clause), golang.org/x/sys v0.28.0 (BSD-3-Clause). `golang.org/x/exp` and `k8s.io/apimachinery` appear in `go.mod` but are not compiled into the binary | module list embedded in the shipped `ziggy-windows.exe` |
| `app/config/scripts/thumbfast.lua` | thumbfast | commit `330d25ff55c7` | MPL-2.0 (the source is the file itself) | upstream LICENSE |
| `app/node/node.exe`, `app/node/LICENSE` | Node.js | 26.15.0 (zip SHA-256 pinned) | MIT, plus the bundled third-party licences in its `LICENSE` | official distribution |
| `OrbitPlayer.exe` (with the embedded TMDB logo and GitHub mark), `app/dhakaflix/*`, `img2bgra.exe` | Orbit Player's own code | this repository | **GPL-3.0-or-later** (`LICENSE`, shipped as `LICENSE.txt`) | owner decision 2026-12-17 |
| (installer stub only) | Inno Setup | 7.1.1 | Inno Setup licence (allows distributing compiled installers) | `licenses/innosetup-license.txt` |
| not shipped | `d3dcompiler_43.dll` (Microsoft) | - | Microsoft redistributable | `build.ps1` copies only `mpv.exe` and `mpv.com` |

*Resolved:* `uosc_icons.otf` is Google's Material Icons Round (`name` table: "Copyright 2019 Google LLC", version dated 2022-07-12), licensed Apache-2.0. The licence text ships as `licenses/uosc-icons-Material-Icons-Apache-2.0.txt`.

## 2. FFmpeg build configuration (confirmed)

The FFmpeg configure string is not stored in `mpv.exe`: it is removed at link time (LTO), and a string search found only libvpx's. The configure flags were therefore read from the recipe, at the commit the release workflow built (`head_sha` of run 48435676886, which is `75033c1e`):

- `--enable-gpl --enable-version3`, with no `--enable-nonfree`.
- GPL-only libraries enabled: `libx264`, `libx265`, `librubberband`, `vapoursynth`, `avisynth`, and others.
- `--enable-openssl`. OpenSSL 3 is Apache-2.0, which is compatible with (L)GPL **v3** only.
- mpv itself is built with the default `-Dgpl=true`.

**Conclusion:** the distributed `mpv.exe` is a GPL-3.0-or-later work. It is redistributable, because nonfree is off. Anyone who redistributes it must meet GPL-3.0 section 6: corresponding source for the *whole* binary, meaning mpv, FFmpeg and every statically linked library at the exact versions used, plus the build scripts.

## 3. The corresponding-source blocker (precise)

**Resolved 2026-12-17 (option A).** The recipe was run locally; every package was built from a source tree that is
now archived as `orbit-mpv-20261217-af46702b05-source.tar.xz` (SHA-256 `26a8967a...3177`, 484 MB), with the commit
of every package (`build-notes/package-revisions.tsv`), the exact configure commands, the recipe, two local
build-configuration fixes (ngtcp2, curl) and the build scripts. The text below describes the original blocker.

The shinchiro recipe clones most libraries at an **unpinned git HEAD**. For example, `x264`, `libass`, `dav1d`, `openssl` and `libplacebo` are each a `GIT_REPOSITORY` with no `GIT_TAG`.

The exact commits are not published:
- The release lists only the mpv and FFmpeg hashes.
- The workflow's console log (143 KB, downloaded to the test folder) shows only "Performing download step (git clone)" lines. The clone output goes to per-package log files inside the runner, and many sources are restored from a cache.
- The workflow's log-to-gist job is disabled (`if: false`).
- GitHub deletes the run's logs after its retention period.

So **the exact corresponding source of the current `mpv.exe` cannot be assembled** from durable public records. A link to the upstream repositories does not satisfy GPL-3.0 section 6(d), and neither does an "ask us" line, because Orbit Player could not actually supply the source.

## 4. Options for the mpv binary (owner decision)

| Option | What it means | Compliance | Effort / risk |
|---|---|---|---|
| **A. Build mpv ourselves (recommended)** | Run the same shinchiro recipe (commit `75033c1e`) in the local WSL Ubuntu, with every package pinned to the commit it resolves to. Archive the `src/` trees and the recipe as `orbit-player-mpv-source-<version>.tar.zst`, published next to each release. | Complete: the exact source is in hand | Free. Several hours of build time and about 30 GB of temporary disk. The new `mpv.exe` must go through the playback regression tests again. |
| B. Use MSYS2 `mingw-w64-ucrt-x86_64-mpv` | Ship MSYS2's dynamically linked mpv and its DLLs. MSYS2 publishes a source package for every exact package version. | Complete, if the matching source packages are mirrored | Larger package (many DLLs), a different FFmpeg feature set, full re-test |
| C. Keep the current binary | Private or internal use only; no public release | Not compliant for public distribution | None |

Until A or B is approved and done, **no public release**. Test builds stay local.

**Decision 2026-12-17: option A, approved and done** (see section 3).

## 5. Project licence (owner decision)

Constraints found:
- The shipped aggregate contains a GPL-3.0-or-later binary (mpv.exe).
- uosc (LGPL-2.1-or-later), thumbfast (MPL-2.0, with no "incompatible with secondary licenses" notice found) and the MIT, BSD and Apache components are all compatible with GPL-3.0.
- The Lua script runs inside mpv and uses its scripting API.

The Orbit Player code (launcher, helpers, Lua script) could in principle use any GPL-3.0-compatible licence (for example MIT), since it is shipped alongside mpv. However, the Lua script is written against mpv's API and is distributed only together with it, so GPL-3.0-or-later avoids any argument about a combined work.

**Recommendation: GPL-3.0-or-later** for all Orbit Player code.
- The prepared `LICENSE` is the unmodified GPL-3.0 text, identical to `packaging/licenses/GPL-3.0.txt`. On approval it is copied to the repository root, and `build.ps1` then ships it as `LICENSE.txt` (that code path already exists).
- Also on approval: set `projectLicence` in `shared/about/about.json` and add a short licence header line to the README.

**Approved and applied 2026-12-17:** `LICENSE` added at the repository root, `projectLicence` set in
`shared/about/about.json`, and the README licence section updated.

## 6. Other obligations (status)

| Item | Status |
|---|---|
| Licence texts shipped in `licenses/` | Done: mpv (GPL, LGPL, Copyright), GPL-3.0, uosc LGPL, thumbfast MPL-2.0, Node, Octicons MIT, Inno Setup |
| Licence texts for ziggy's Go dependencies and the uosc icon font | **Added:** `licenses/ziggy-dep-*.txt` (3 files) and `licenses/uosc-icons-Material-Icons-Apache-2.0.txt` |
| Third-party notices | `packaging/THIRD_PARTY_NOTICES.md`, updated with the FFmpeg findings |
| TMDB attribution | Shown in About and the notices; TMDB's terms require it |
| Trademarks (TMDB logo, GitHub mark) | Used only for attribution and the repository link |
| Corresponding source for mpv.exe | **Done**: source archive published with each release (section 3) |
