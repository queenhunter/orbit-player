# Orbit Player - Third-party notices

Orbit Player bundles the following unmodified third-party components. Their
licence texts are in the `licenses` folder next to this file.

## mpv (media player engine)

- Files: `app\mpv\mpv.exe`, `app\mpv\mpv.com`, `app\mpv\mpv\fonts.conf`
- Version: mpv v0.42.0-269-gafd386480, Windows x86_64 build `20261210` by
  shinchiro/mpv-winbuild-cmake. FFmpeg and other libraries are statically linked.
- Licence: mpv is GPL-2.0-or-later (`licenses\mpv-Copyright.txt`,
  `licenses\mpv-LICENSE.GPL.txt`, `licenses\mpv-LICENSE.LGPL.txt`). FFmpeg in
  this build is configured with `--enable-gpl --enable-version3` (build recipe
  commit 75033c1e5b207aee88d0c44a5839331ba64dfb5d, `packages/ffmpeg.cmake`), so
  `mpv.exe` as distributed is licensed under the GNU GPL version 3 or later
  (`licenses\GPL-3.0.txt`).
- Corresponding source:
  - mpv: https://github.com/mpv-player/mpv/tree/afd386480c27e8556e9fdef503a9ca82ab754d4f
  - Build recipe and pinned library sources: https://github.com/shinchiro/mpv-winbuild-cmake
    (release `20261210`: https://github.com/shinchiro/mpv-winbuild-cmake/releases/tag/20261210)
  - PENDING before any public release: a complete corresponding-source archive
    for this exact binary (see docs/LICENSING_AUDIT.md in the source tree).
- `d3dcompiler_43.dll` from that build is intentionally not redistributed;
  Windows 10/11 already include `d3dcompiler_47.dll`.

## uosc (on-screen controls)

- Files: `app\config\scripts\uosc\`, `app\config\fonts\`
- Version 5.12.0, https://github.com/tomasklaen/uosc
- Licence: LGPL-2.1 (`licenses\uosc-LICENSE.LGPL.txt`)
- Unmodified. Only options in `app\config\script-opts\uosc.conf` are changed
  (`autohide=yes`, `controls=`). The macOS and Linux helper binaries are omitted.
- `app\config\scripts\uosc\bin\ziggy-windows.exe` is uosc's own helper (Go). Its
  Go dependencies are licensed BSD-3-Clause (atotto/clipboard, golang.org/x/exp,
  golang.org/x/sys), BSD-2-Clause (pkg/browser) and Apache-2.0
  (k8s.io/apimachinery).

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
