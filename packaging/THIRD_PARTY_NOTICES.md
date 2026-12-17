# Orbit Player - Third-party notices

Orbit Player bundles the following unmodified third-party components. Their
licence texts are in the `licenses` folder next to this file.

## mpv (media player engine)

- Files: `app\mpv\mpv.exe`, `app\mpv\mpv.com`, `app\mpv\mpv\fonts.conf`
- Version: mpv v0.42.0-289-gaf46702b0 with FFmpeg N-130108-ga969c0ca8, Windows x86_64.
  Built for Orbit Player on 2026-12-17 from the shinchiro/mpv-winbuild-cmake recipe
  (commit 75033c1e5b207aee88d0c44a5839331ba64dfb5d) with its GCC/mingw-w64 toolchain.
  FFmpeg and the other libraries are statically linked. The sources are used as the
  recipe fetches and patches them; Orbit Player added only two build-configuration
  fixes (ngtcp2 and curl configure checks, GNU ld link order) that change no source code.
- Licence: mpv is GPL-2.0-or-later (`licenses\mpv-Copyright.txt`,
  `licenses\mpv-LICENSE.GPL.txt`, `licenses\mpv-LICENSE.LGPL.txt`). FFmpeg in
  this build is configured with `--enable-gpl --enable-version3` and without
  `--enable-nonfree` (recipe `packages/ffmpeg.cmake`), so
  `mpv.exe` as distributed is licensed under the GNU GPL version 3 or later
  (`licenses\GPL-3.0.txt`).
- Corresponding source:
  - `orbit-mpv-20261217-af46702b05-source.tar.xz` (SHA-256
    26a8967ac13332c880c0af11b7af2745e74feda758fdc482cd50522fe3843177), published on the
    same release page as every Orbit Player download that contains this `mpv.exe`.
    It holds every library source exactly as compiled, the build recipe, the two build
    fixes, the exact configure command and commit of every package, and the build scripts.
  - mpv upstream: https://github.com/mpv-player/mpv/tree/af46702b0501c33c3affee36bd0b2ea871528b83
  - FFmpeg upstream: https://github.com/FFmpeg/FFmpeg/tree/a969c0ca8ab42e99afa652baf1b724a241893a39
  - Build recipe: https://github.com/shinchiro/mpv-winbuild-cmake/tree/75033c1e5b207aee88d0c44a5839331ba64dfb5d
- No `d3dcompiler` DLL is redistributed; Windows 10/11 already include `d3dcompiler_47.dll`.

## uosc (on-screen controls)

- Files: `app\config\scripts\uosc\`, `app\config\fonts\`
- Version 5.12.0, https://github.com/tomasklaen/uosc
- Licence: LGPL-2.1 (`licenses\uosc-LICENSE.LGPL.txt`)
- Unmodified. Only options in `app\config\script-opts\uosc.conf` are changed
  (`autohide=yes`, `controls=`). The macOS and Linux helper binaries are omitted.
- `app\config\scripts\uosc\bin\ziggy-windows.exe` is uosc's own helper (Go). Its
  Go dependencies compiled into the binary (from its embedded module list, go1.23.1) are:
  - github.com/atotto/clipboard v0.1.4, BSD-3-Clause
    (`licenses\ziggy-dep-atotto-clipboard-BSD-3-Clause.txt`)
  - github.com/pkg/browser v0.0.0-20240102092130-5ac0b6a4141c, BSD-2-Clause
    (`licenses\ziggy-dep-pkg-browser-BSD-2-Clause.txt`)
  - golang.org/x/sys v0.28.0, BSD-3-Clause
    (`licenses\ziggy-dep-golang-x-sys-BSD-3-Clause.txt`)
- `app\config\fonts\uosc_icons.otf` is Google's Material Icons Round font
  ("Copyright 2019 Google LLC"), licensed Apache-2.0
  (`licenses\uosc-icons-Material-Icons-Apache-2.0.txt`).

## thumbfast (seek-bar thumbnails)

- File: `app\config\scripts\thumbfast.lua`
- Commit 330d25ff55c749046051370a2afe5cd045e8f9fe, https://github.com/po5/thumbfast
- Licence: MPL-2.0 (`licenses\thumbfast-LICENSE.MPL-2.0.txt`). Unmodified; the
  source is the file itself.

## Node.js (runtime for the catalog helper workers)

- Files: `app\node\node.exe`, `app\node\LICENSE`
- Version 26.15.0, https://nodejs.org/
- Licence: MIT, plus the licences of its bundled dependencies (`licenses\node-LICENSE.txt`).

## Inno Setup (installer only)

The installer (`OrbitPlayer-Setup.exe`) is created with Inno Setup
(https://jrsoftware.org/isinfo.php); see `licenses\innosetup-license.txt`.

## TMDB

This product uses the TMDB API but is not endorsed or certified by TMDB.
Movie metadata, posters and ratings are fetched from TMDB with the application's
built-in credentials, or with the user's own credentials if they were entered in
Settings. https://www.themoviedb.org/

The About window shows TMDB's official logo (`blue_short`, downloaded unmodified
from TMDB's logo assets; the original SVG is kept in `shared/about/` of the
source tree, and the launcher embeds a PNG render of it). The TMDB name and logo
are TMDB's trademarks and are used only for the required attribution.

## Octicons (GitHub mark in the About window)

- Icon: `mark-github` from https://github.com/primer/octicons, rendered in white
  and embedded in the launcher (`OrbitPlayer.exe`) as a link icon to the project repository.
- Licence: MIT (`licenses\octicons-LICENSE.MIT.txt`). The GitHub name and logo
  are trademarks of GitHub, Inc.

## Windows components used but not redistributed

`curl.exe`, `tar.exe` and the .NET Framework 4.8 are part of Windows 10/11 and
are used from the system.
