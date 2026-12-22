<div align="center">

# Orbit Player

**A cinematic streaming experience**

A Windows media player for h5ai media gateways: a poster homepage, folder browsing and search,
with native playback in [mpv](https://mpv.io/).

</div>

---

## Contents

- [About](#about)
- [Features](#features)
- [Screenshots](#screenshots)
- [Download and installation](#download-and-installation)
- [Working servers](#working-servers)
- [Initial setup](#initial-setup)
- [How to use](#how-to-use)
- [System requirements](#system-requirements)
- [Technology and acknowledgements](#technology-and-acknowledgements)
- [Credits](#credits)
- [Licensing](#licensing)
- [Troubleshooting](#troubleshooting)
- [Building from source](#building-from-source)
- [Support and contribution](#support-and-contribution)

## About

Orbit Player connects to an h5ai media gateway on your network, indexes its folders and presents the
library as a poster homepage. Movies, TV series and anime play directly from the server in mpv: nothing is
downloaded first, and no extra streaming server or cloud service is involved.

- **The gateway is the source of truth.** The homepage, search and folder browser are built from what the
  server actually lists.
- **Artwork and details from TMDB.** The player includes built-in TMDB credentials, so you do not need a TMDB
  account or API key.
- **One window.** Browsing, details, playback and the gateway's own folder view all stay inside the player.

## Features

### Available now

| Area | What it does |
|---|---|
| Homepage | A library layout built from the gateway: a sidebar with **Home**, **Movies**, **TV Series** and **Anime**, search above the poster grid, and collapsible TMDB genre filters in the sidebar. Quality (4K, 1080p, 720p), audio (Dual Audio, Bengali, English) and type (Movies, Series) filters combine with genres; the grid opens on recently added titles and can be sorted by Recent, A-Z or Year (Ctrl+S). The foot of the sidebar holds **Continue Watching**, **Bookmarks**, the **Gateway** folders and Settings. Ctrl+O switches to the earlier row-style homepage (recently uploaded, IMDb Top 250, 1080p, 720p, Dual Audio and more). |
| Movies, TV series and anime | Sorted using the gateway's category folders. Series and anime open to their seasons and episodes. |
| Quality grouping | 1080p and 720p releases of the same movie share one card. Choose the version with `q` or the quality button in the details panel. |
| Search | Global search across the player's local index of the gateway. Press `/` or simply start typing. |
| Movie details | Press `i` for the rating, genres, release date, runtime, director, cast and overview. |
| TMDB posters and metadata | Posters, backdrops and details are fetched from TMDB and cached locally. When TMDB has no match, images from the gateway folder are used where available. |
| Dual Audio | A **DUAL AUDIO** badge and homepage row for releases whose names mark two or more audio tracks (for example "Dual Audio" or "Multi Audio"). Detection is based on file and folder names only; the audio tracks themselves are not inspected. |
| Playback | mpv with hardware decoding when available, an on-screen control bar (uosc) and seek-bar thumbnails (thumbfast). |
| Audio tracks and subtitles | Subtitle and audio-track buttons in the control bar. Matching subtitles can be retrieved silently through OpenSubtitles when an API key is configured. The audio button appears when a file has more than one audio track. |
| Resume | Playback positions are saved, and unfinished titles appear in **Continue Watching**. |
| Bookmarks | Bookmark movies, episodes or folders. Bookmarks are kept across restarts, and items that are no longer available are marked. |
| Gateway browser | The **Gateway** button opens the gateway's original folder structure inside the player. |
| Settings and About | Gateway address, connection test, optional TMDB credentials, and an About window with credits, licences and the TMDB attribution. |
| Packages | A Windows installer (per-user by default, no administrator prompt) and a portable ZIP. |

### Planned (not available yet)

- Support for other server types, such as plain HTTP folder listings and FTP, with a separate catalogue for each gateway.
- A small built-in starter index so the homepage is not empty while the first index is built.
- Android phone and Android TV versions.

## Screenshots

The numbered badges mark the parts described in each caption. Server paths and audio-track names are blurred.

<table>
<tr>
<td width="50%"><img src="docs/images/01-library-home.png" alt="Library homepage"><br><b>Library homepage</b>: (1) Browse, (2) filters, (3) library bar, (4) the Home view with recently added titles.</td>
<td width="50%"><img src="docs/images/02-movies-view.png" alt="Movies view"><br><b>Movies</b>: (1) the selected section, (2) title count and sort order.</td>
</tr>
<tr>
<td><img src="docs/images/03-quality-filter.png" alt="Quality filter"><br><b>Quality filter</b>: (1) 1080p turned on, (2) the count narrows to matching titles.</td>
<td><img src="docs/images/04-movie-details.png" alt="Details panel"><br><b>Details panel</b> (<code>i</code>): (1) rating, Dual Audio badge and genres, (2) Play, (3) Bookmark, (4) quality (<code>q</code>).</td>
</tr>
<tr>
<td><img src="docs/images/05-search.png" alt="Search"><br><b>Search</b>: (1) search box, (2) match count (F2 shows hidden releases), (3) a result.</td>
<td><img src="docs/images/06-gateway-folders.png" alt="Gateway folders"><br><b>Gateway folders</b>: (1) breadcrumb with Back arrow, (2) a server folder, (3) the Gateway button, (4) item count.</td>
</tr>
<tr>
<td><img src="docs/images/07-gateway-movie-folder.png" alt="Gateway movie folder"><br><b>A gateway movie folder</b>: (1) folder name with Back arrow, (2) breadcrumb, (3) a movie with quality and year, (4) item count.</td>
<td><img src="docs/images/08-playback.png" alt="Playback"><br><b>Playback</b>: (1) <b>Library</b> returns to the library, (2) the title being played.</td>
</tr>
<tr>
<td><img src="docs/images/09-control-bar.png" alt="Control bar"><br><b>Control bar</b>: (1) play/pause, (2) menu, (3) subtitles, (4) audio tracks, (5) quality, (6) speed, (7-9) shuffle and loop, (10-12) previous, playlist and next, (13) fullscreen, (14, 15) elapsed and remaining time.</td>
<td><img src="docs/images/10-audio-tracks.png" alt="Audio tracks"><br><b>Audio tracks</b>: (1) the current track, (2) the other tracks in the file.</td>
</tr>
<tr>
<td><img src="docs/images/11-subtitles.png" alt="Subtitles"><br><b>Subtitles</b>: (1) load an external subtitle file, (2) the selected track, (3) the subtitle on screen.</td>
<td><img src="docs/images/12-continue-watching.png" alt="Continue Watching"><br><b>Continue Watching</b>: (1) the Continue Watching button, (2) an unfinished title, which resumes where you left off.</td>
</tr>
<tr>
<td><img src="docs/images/13-bookmarks.png" alt="Bookmarks"><br><b>Bookmarks</b>: (1) the Bookmarks button (Ctrl+M), (2) bookmarked titles.</td>
<td><img src="docs/images/14-home-tmdb-hero.png" alt="Home screen with a wide TMDB Hero backdrop"><br><b>Featured Hero</b>: a landscape TMDB backdrop above the recently added library.</td>
</tr>
<tr>
<td><img src="docs/images/15-movies-genre-browser.png" alt="Movies view with the Genres browser expanded in the sidebar"><br><b>Genre browser</b>: expand Genres in the sidebar; search remains above the poster grid.</td>
<td><img src="docs/images/16-movies-action-filter.png" alt="Movies filtered by the Action genre"><br><b>Local genre filter</b>: Action is selected and the grid shows matching library titles.</td>
</tr>
</table>

See the [Orbit Player 1.1.0 release notes](docs/ORBIT_PLAYER_1.1.0_RELEASE.md) for the complete feature summary and download links.

## Download and installation

> **Download Orbit Player 1.1.0** from the [Releases page](https://github.com/queenhunter/orbit-player/releases).
> Each release includes `SHA256SUMS.txt` for checking your download and the corresponding source of the
> bundled mpv.

There are two packages:

| Package | File | Use it if you want |
|---|---|---|
| Installer | `OrbitPlayer-Setup.exe` | A normal installation with Start Menu entries and an uninstaller. |
| Portable | `OrbitPlayer-Portable.zip` | To run the player from any writable folder, such as a USB drive, without installing it. |

### Installer

1. Run `OrbitPlayer-Setup.exe`. By default it installs for the current user only, without an administrator
   prompt. You can choose to install for all users instead.
2. Leave **Create a desktop shortcut** ticked if you want a desktop shortcut.
3. Finish the setup. The player can start straight away.

The installer adds these Start Menu entries: **Orbit Player**, **Orbit Player Settings**,
**Orbit Player Read Me** and **Uninstall Orbit Player**.

### Portable ZIP

1. Extract `OrbitPlayer-Portable.zip` to a writable folder, for example `D:\Apps` or a USB drive.
   Do not extract it into `Program Files`.
2. Open the extracted `OrbitPlayer-Portable` folder and run `OrbitPlayer.exe`.

The file `portable.flag` turns on portable mode: all your data is stored in the `data` folder next to the
exe. To upgrade, replace everything except the `data` folder.

### Uninstall

- **Installer version:** uninstall from Windows *Settings > Apps* or with **Uninstall Orbit Player** in the
  Start Menu. You are asked whether to also delete your settings, bookmarks, history and caches. The default
  answer is **No**, which keeps them.
- **Portable version:** close the player and delete the `OrbitPlayer-Portable` folder.

## Working servers

Orbit Player works with **h5ai media gateways**, the servers many users call "FTP servers"; the player
connects to them over HTTP. This table lists gateways known to work with Orbit Player. It gives names only:
enter your own gateway's address on the first-run screen or in Settings.

| Server | Status | Developer test | Community verification |
|---|---|---|---|
| **SamOnline** | First working server | Passed: connected and tested successfully by the developer during the Orbit Player 1.0.0 release smoke test (connection test, homepage and catalogue, movie playback and seeking). | **Pending:** not yet confirmed by other users. |

The primary Gateway address for **SamOnline** is `http://172.16.50.4/`. This is a private-network
address and is accessible only to users with appropriate **SamOnline** network access. Users outside
that network cannot assume it will work. **SamOnline** is an example working server; Orbit Player
does not require every user to connect to it.

**Help verify a server.** If you use Orbit Player with an h5ai gateway, report whether it works by opening an
issue on [GitHub Issues](https://github.com/queenhunter/orbit-player/issues) with the server name, the Orbit
Player version and what you tested. Do not post the gateway address, credentials or your `config.json`.
A server is added to this table, or its community verification updated, only after a user has confirmed it.

## Initial setup

The **Settings** window opens the first time the player starts. For example, **SamOnline** users
with appropriate network access can use this Gateway URL:

1. Under **Gateway URL**, enter `http://172.16.50.4/` for **SamOnline**. Users on other networks must
   enter the address of their own compatible h5ai Gateway.
   This is the only required setting; no gateway is preconfigured.
2. Click **Test connection**. The result shows whether the gateway is reachable and whether TMDB accepted
   the credentials, for example *"TMDB (built-in credentials): credentials accepted."*
3. Click **Save and launch**.

The player then builds a search index of your Gateway in the background. Movies, TV Series and Anime are
populated automatically from category folders found while indexing that Gateway; they do not need separate
Gateway addresses or manual category-path configuration. The homepage and search fill in as the index grows,
which can take a few minutes on large gateways.

### TMDB credentials

No TMDB account or API key is needed: TMDB works out of the box with the player's built-in credentials.

Users who have been given their own authorised TMDB credentials can enter them under
**Advanced: TMDB credentials** in Settings. The fields are masked (tick **Show keys** to reveal them),
and leaving a field empty keeps its current value. **Use the built-in credentials** removes your own
credentials again.

### Changing settings later

- Installer version: open **Orbit Player Settings** from the Start Menu.
- Portable version: run `OrbitPlayer.exe --setup`.

If the player is already running, the changes apply the next time it starts.

### Where your data is stored

| Data | Installer version | Portable version |
|---|---|---|
| Settings (`config.json`), bookmarks, history | `%LOCALAPPDATA%\OrbitPlayer` | `data\` |
| Poster and metadata cache | `%LOCALAPPDATA%\OrbitPlayer\tmdb_cache` | `data\tmdb_cache` |
| Search index | `%LOCALAPPDATA%\OrbitPlayer\cache` | `data\cache` |
| Logs | `%LOCALAPPDATA%\OrbitPlayer\logs` | `data\logs` |

**Upgrading from the previous name.** Earlier versions were called SamOnline MPV and kept their data in
`%LOCALAPPDATA%\SamOnlineMPV`. The first time Orbit Player starts, it copies that folder to
`%LOCALAPPDATA%\OrbitPlayer`, verifies every file (file list, size and SHA-256) and then renames the old folder
to `SamOnlineMPV.migrated`, which stays as a rollback copy. If anything goes wrong, nothing is changed: Orbit Player
uses the old folder for that session and tries again at the next start. If both folders already exist, nothing is
merged and `OrbitPlayer` is used. The portable version keeps its `data` folder as it is. To go back to the
old data, close Orbit Player, delete `%LOCALAPPDATA%\OrbitPlayer` and rename `SamOnlineMPV.migrated` back to
`SamOnlineMPV`. When you no longer need the rollback copy, delete `SamOnlineMPV.migrated`, or choose
*Delete my data* when uninstalling.

`config.json` contains your gateway address and, only if you entered them, your own TMDB credentials. Do not
share it or the portable `data` folder. The player uses its own mpv configuration; an existing mpv
installation and its `%APPDATA%\mpv` settings are never loaded or changed.

## How to use

### Homepage and library

Use the arrow keys or the mouse to move between cards, and **Enter** to open a title. With the mouse, the first
click on a homepage card shows its details panel and a second click opens it; in folders, search and bookmarks a
single click opens the item.

| Key | Action |
|---|---|
| Arrow keys / mouse wheel | Move the selection |
| Enter | Play a movie, or open a series, folder or file |
| Click | Homepage: show the details panel, click the same card again to open it. Folders, search and bookmarks: open the item |
| `i` | Show or hide the details panel |
| `q` | Switch quality (for example 1080p / 720p) |
| `b` or Ctrl+B | Bookmark the selected item |
| Ctrl+M | Show bookmarks |
| `/` or start typing | Search |
| Ctrl+H | Back to the top of the homepage |
| Ctrl+R | Refresh posters |
| Backspace | Close the details panel, or go back |
| Esc | Leave fullscreen, or close the details panel |

In the folder browser and search results you can also use **Tab** to switch focus, **Ctrl+G** to switch
between the poster grid and the list (in the list, double-click a row to open it), and **F2** to show all releases.

### Search

Press `/` or start typing on the homepage. Search covers the whole local index of the gateway, so results
appear only for parts of the gateway that have already been indexed.

### Opening movies and episodes

- **Movies:** select a card and press **Enter**, or open the details panel with `i` and choose **Play**.
  If the movie exists in more than one quality, choose the version with `q` first.
- **Series and anime:** open the card to see its seasons and episodes, then select an episode.
- **Gateway folders:** click **Gateway** at the foot of the sidebar, or press **Ctrl+G** on the homepage, to browse the gateway's original folders.

### Playback controls

| Key | Action |
|---|---|
| Space | Play / pause |
| Left / Right | Seek 5 seconds |
| Shift+Left / Shift+Right | Seek 30 seconds |
| Up / Down | Volume |
| Enter or F | Toggle fullscreen |
| Esc | Leave fullscreen; when not in fullscreen, return to the library |
| M | Mute |
| Backspace | Stop and return to the library |
| `g` | Show or hide the library over the video |

Move the mouse to show the control bar at the bottom of the video. It contains the seek bar, play/pause,
subtitles, audio tracks, playback speed and fullscreen.

### Audio tracks and subtitles

Use the subtitle and audio-track buttons in the control bar to choose a track. The audio-track button is
shown when the file contains more than one audio track.

### Bookmarks and Continue Watching

- Press `b` / **Ctrl+B**, or click **Bookmark** in the details panel, to save a movie, episode or folder.
- Open your list with **Ctrl+M** or the **Bookmarks** button. Bookmarks are stored locally and kept across
  restarts.
- Titles you stop part-way through appear in **Continue Watching**, and resume from where you left off.

### Settings and About

The **Settings** window holds the gateway address, the connection test and the advanced TMDB section. Its
**About** button shows the version, credits, the project repository, the TMDB attribution and the licences of
the bundled components.

## System requirements

| Requirement | Details |
|---|---|
| Operating system | Windows 10 version 1809 or later, or Windows 11, 64-bit (x64). This is the installer's minimum; development and testing were done on Windows 11 Pro. |
| Network | Access to your h5ai gateway, which is usually only reachable on its own network. Internet access is needed for TMDB posters and details; the catalogue works without it. |
| Included | mpv, Node.js, uosc and thumbfast are bundled. The launcher uses the .NET Framework 4.x that is part of Windows 10 and 11. |
| Disk space | The portable version uses about 253 MB when extracted (the portable ZIP download is about 99 MB), plus the local cache. The cache grows with the gateway: about 150 MB, including a 120 MB search index, for a gateway with roughly 317,000 entries. |

**Hardware decoding:** the player uses mpv's `hwdec=auto-safe` setting. It decodes on the graphics card when
the card and driver support the video format, and otherwise falls back to software decoding, which uses more
CPU. Older graphics cards may not support some formats, such as HEVC or AV1, in hardware.

Other devices and platforms, including Windows on ARM, have not been tested.

## Technology and acknowledgements

| Component | Role | Licence |
|---|---|---|
| [mpv](https://mpv.io/) ([source](https://github.com/mpv-player/mpv)) | Media player engine; built for Orbit Player with the [shinchiro/mpv-winbuild-cmake](https://github.com/shinchiro/mpv-winbuild-cmake) recipe (corresponding source published with each release) | GPL-3.0-or-later as distributed (mpv itself is GPL-2.0-or-later; the bundled FFmpeg is built with `--enable-version3`) |
| [uosc](https://github.com/tomasklaen/uosc) | On-screen controls | LGPL-2.1 |
| [thumbfast](https://github.com/po5/thumbfast) | Seek-bar thumbnails | MPL-2.0 |
| [Node.js](https://nodejs.org/) | Runtime for the catalogue helper workers | MIT |
| [Inno Setup](https://jrsoftware.org/isinfo.php) | Installer (build tool only) | Inno Setup License |
| [Octicons](https://github.com/primer/octicons) | GitHub mark in the About window | MIT |

Thanks to the developers and contributors of these projects and of the libraries they include.
The full notices are in [`packaging/THIRD_PARTY_NOTICES.md`](packaging/THIRD_PARTY_NOTICES.md) and the licence
texts in [`packaging/licenses/`](packaging/licenses/). Packaged builds include them as
`THIRD_PARTY_NOTICES.txt` and the `licenses` folder.

### TMDB

<a href="https://www.themoviedb.org/"><img src="shared/about/tmdb_logo_blue_short.svg" alt="The Movie Database (TMDB)" height="24"></a>

Movie and television metadata, posters and ratings are provided by [TMDB](https://www.themoviedb.org/).

**This product uses the TMDB API but is not endorsed or certified by TMDB.**

## Credits

**Designed & Developed by Md Boneyamin Saimon**

GitHub: [https://github.com/queenhunter/orbit-player](https://github.com/queenhunter/orbit-player)

## Licensing

- **Project licence:** Orbit Player is licensed under the GNU General Public License, version 3 or (at your
  option) any later version (GPL-3.0-or-later). See [`LICENSE`](LICENSE).
- **Bundled components** keep their own licences (see the table above). mpv is distributed under the GNU GPL.
- **Corresponding source:** the complete corresponding source of the bundled `mpv.exe` (mpv, FFmpeg and every
  statically linked library, with the build recipe and scripts) is published as a source archive on the same
  release page as the packages. See [`docs/LICENSING_AUDIT.md`](docs/LICENSING_AUDIT.md).

## Troubleshooting

| Problem | What to try |
|---|---|
| "No gateway configured" | Open Settings and enter the gateway URL. |
| Gateway not reachable | The gateway is usually only reachable on its own network (ISP or LAN). Check the address in a web browser, then use **Test connection** in Settings. |
| No posters, ratings or details | TMDB may be unreachable from your network. Use **Test connection** in Settings. If you entered your own credentials and they were rejected, choose **Use the built-in credentials**. Press **Ctrl+R** to refresh posters. |
| Homepage or search is empty or incomplete | The index is still being built in the background. Wait a few minutes; the homepage and search fill in as it progresses. |
| Index or cache seems broken | Close the player and delete the `cache` folder (search index) or `tmdb_cache` folder (posters and metadata) in your data folder. Both are rebuilt on the next start. Bookmarks and history are stored separately and are not affected. |
| Video does not play or stutters | Check that the gateway is reachable and the file opens in a web browser. Large files need a stable connection to the gateway. |
| No audio-track button | The file has only one audio track. A "Dual Audio" badge is based on the release name and does not guarantee two tracks. |
| Subtitles missing | Use the subtitle button in the control bar to see which subtitle tracks the file contains. |
| "Already running" | Only one instance can run at a time. Close the open player window first. |

Logs are in the `logs` folder listed in [Where your data is stored](#where-your-data-is-stored).

## Building from source

The Windows packages are built with `packaging\build.ps1` using free tools that are built into Windows, plus
Inno Setup for the installer. Prerequisites and options are described in
[`docs/BUILDING.md`](docs/BUILDING.md).

```powershell
powershell -ExecutionPolicy Bypass -File packaging\build.ps1 -Version 1.1.0
```

## Support and contribution

- **Bug reports and feature requests:** open an issue on
  [GitHub Issues](https://github.com/queenhunter/orbit-player/issues). Include the version shown in
  **About**, your Windows version, the steps to reproduce the problem and, if possible, the relevant log lines.
  Remove your gateway address and any credentials before posting, and never attach `config.json`.
- **Contributions:** pull requests are built automatically by the repository's GitHub Actions workflow.
  Contributions are accepted under GPL-3.0-or-later. For larger changes, please open an issue first.

There is no other official support channel.
