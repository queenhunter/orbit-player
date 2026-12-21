# Orbit Player - Installation and usage

Orbit Player is a desktop media player for h5ai media
gateways. It has a poster homepage, a folder browser and global
search, and plays everything natively in mpv.

Requirements: Windows 10 (1809) or Windows 11, 64-bit, and network access to
your gateway. Nothing else is needed: mpv, uosc, thumbfast and Node.js are bundled.

## Install (OrbitPlayer-Setup.exe)

1. Run `OrbitPlayer-Setup.exe`. By default it installs for the current user
   only (no administrator prompt); choose "Install for all users" if you prefer.
2. Leave "Create a desktop shortcut" ticked if you want one.
3. Start Menu entries: **Orbit Player**, **Orbit Player Settings**,
   **Orbit Player Read Me** and **Uninstall Orbit Player**.

Uninstall from *Settings > Apps* or the Start Menu. You are then asked what to do
with your settings, bookmarks, history, search index and caches:

- **Keep my data (recommended)** is the default (Enter). Everything stays in
  `%LOCALAPPDATA%\OrbitPlayer`, and a later installation continues where you left off.
- **Delete my data** asks once more, with **No** as the default, before the folder
  is removed. This cannot be undone.

A silent uninstall (`unins000.exe /VERYSILENT`) always keeps your data.

## Portable (OrbitPlayer-Portable.zip)

1. Extract the zip to a writable folder, for example a USB drive or
   `D:\Apps`. Do not extract it into `Program Files`.
2. Run `OrbitPlayer.exe` in the extracted `OrbitPlayer-Portable` folder.

The file `portable.flag` switches on portable mode: all user data is written to
the `data` folder next to the exe, separate from the bundled files in `app`.
To upgrade, replace everything except `data`. To remove it, delete the folder.

## First launch

The Settings window appears the first time the player starts:

- **Gateway URL** (required): the address of your gateway, for example
  `http://192.168.0.10/`. Nothing is preconfigured.

Posters, ratings, backdrops and movie details from TMDB work out of the box: the
player has built-in TMDB credentials, so you do not need a TMDB account or key.
Authorised users can replace them under **Advanced: TMDB credentials** in
Settings; the fields are masked, and an empty field keeps the current value.

TMDB is only asked about titles on the homepage, your searches and titles you
open; browsing folders and watching videos never contact TMDB. If TMDB is
unavailable or limits requests, the player pauses TMDB requests for a while and
keeps showing the posters and details it already has.

Use **Test connection** to check the gateway and TMDB, then **Save and launch**. To change them
later, open **Orbit Player Settings** from the Start Menu, or run
`OrbitPlayer.exe --setup` (portable).

The first start builds a search index of your gateway in the background; the
homepage and search fill in as it progresses.

## Where your data is stored

| | Installed | Portable |
|---|---|---|
| Settings (`config.json`) | `%LOCALAPPDATA%\OrbitPlayer` | `data\` |
| Bookmarks, history | `%LOCALAPPDATA%\OrbitPlayer` | `data\` |
| Poster and metadata cache | `%LOCALAPPDATA%\OrbitPlayer\tmdb_cache` | `data\tmdb_cache` |
| Search index (one per gateway) | `%LOCALAPPDATA%\OrbitPlayer\cache\indexes\<gateway>` | `data\cache\indexes\<gateway>` |
| Homepage (one per gateway) | `%LOCALAPPDATA%\OrbitPlayer\home\<gateway>` | `data\home\<gateway>` |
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

`<gateway>` is derived from the gateway address, for example `http://192.168.1.10/`
becomes `192.168.1.10`. Each gateway keeps its own search index and homepage, so
switching gateways in Settings and back reuses them. The index is refreshed in the
background every 6 hours (new and changed files are merged in) and the refresh
pauses while a video plays.

**Upgrading from 0.1.0:** the first start moves the existing search index
(`cache\search_index.tsv`) and homepage into the per-gateway folders, after
verifying the copies; nothing is rebuilt. Going back to 0.1.0 afterwards is not
supported: 0.1.0 only looks for `cache\search_index.tsv`, which no longer exists,
so it builds its search index again from scratch.

`config.json` holds your gateway address and, only if you replaced them in
Settings, your own TMDB credentials in plain text. The built-in credentials are
never written to it. In installed mode it is readable only by your Windows
account. Do not share it or the portable `data` folder. Settings and your own
credentials are kept across restarts and upgrades.

The player uses its own mpv configuration (`app\config`). An existing mpv
installation and its `%APPDATA%\mpv` settings are never loaded or changed.

## Keys

The homepage is a poster library: a sidebar with Home, Movies, TV Series and Anime, filters for quality
(4K, 1080p, 720p), audio (Dual Audio, Bengali, English) and type (Movies, Series), and a poster grid. Filters
combine: options inside one group widen the list, different groups narrow it. The **Gateway** entry at the foot
of the sidebar opens the original server folders in the same style (same sidebar, posters and grid) with a
breadcrumb and a Back arrow; the server's own artwork is shown where a folder has one. Search uses the same
layout. In Movies, TV Series and Anime, search stays above the poster grid. Open **Genres** in the left sidebar
to choose one or more local-library genres; selected genres combine with AND and **Clear All** removes the genre
selection. Ctrl+O switches to the previous row-style homepage and back.

In Movies, TV Series and Anime, search stays above the poster grid. The **Genres** section expands in the left
sidebar and lists genres represented by the loaded local catalogue. Select a genre to filter the current grid;
select more than one to require every selected genre. Collapse the list to save sidebar space while keeping the
selection active. Use **Clear All** to restore the unfiltered category. Filtering works from the loaded index.

![Orbit Player 1.1.0 Hero with a wide TMDB backdrop](images/14-home-tmdb-hero.png)

The featured Hero uses wide TMDB backdrop artwork. If a title has no TMDB backdrop, Orbit Player uses its dark
fallback instead of stretching a portrait poster.

![Movies with the Genres browser expanded](images/15-movies-genre-browser.png)

The search field stays above the poster grid while genre choices expand in the sidebar.

![Movies filtered by Action](images/16-movies-action-filter.png)

The count and poster grid update to the matching titles in the local catalogue.

![Library homepage](images/01-library-home.png)

Library homepage: (1) Browse, (2) filters, (3) library bar, (4) the Home view with recently added titles.

![Movies view](images/02-movies-view.png)

Movies: (1) the selected section, (2) title count and sort order (Ctrl+S).

![Quality filter](images/03-quality-filter.png)

Quality filter: (1) 1080p turned on, (2) the count narrows to matching titles.

![Gateway folders](images/06-gateway-folders.png)

Gateway folders: (1) breadcrumb with Back arrow, (2) a server folder, (3) the Gateway entry, (4) item count.

![Gateway movie folder](images/07-gateway-movie-folder.png)

A gateway movie folder: (1) folder name with Back arrow, (2) breadcrumb, (3) a movie with quality and year,
(4) item count.

![Search](images/05-search.png)

Search: (1) search box, (2) match count (F2 shows hidden releases), (3) a result.

Library (homepage, folders, search):

| Key | Action |
|---|---|
| Arrow keys / mouse | Move the selection |
| Enter | Open a folder, title or file |
| Click | Homepage: show the details panel, click the same card again to open it. Folders, search and bookmarks: open the item. List view (Ctrl+G): double-click a row |
| `i` | Show or hide the details panel |
| `q` | Switch quality (for example 1080p / 720p) |
| Backspace | Back |
| `/` | Search |
| Tab | Switch focus between the sidebar and the posters |
| Ctrl+H | Homepage (from anywhere in the library, the gateway folders, search or bookmarks) |
| Ctrl+G | On the homepage: open the gateway folders. In the folders: poster grid / list |
| Ctrl+S | Sort the library: Recent, A-Z, Year |
| Ctrl+O | Library homepage / classic row homepage |
| Ctrl+B | Bookmark the selected item |
| Ctrl+M | Show bookmarks |
| Ctrl+R | Refresh posters (each title at most once per 10 minutes; not while TMDB is paused) |
| F2 | Show all releases |

![Details panel](images/04-movie-details.png)

Details panel (`i`): (1) rating, Dual Audio badge and genres, (2) Play, (3) Bookmark, (4) quality (`q`).

![Continue Watching](images/12-continue-watching.png)

Continue Watching: (1) the Continue Watching button, (2) an unfinished title, which resumes where you left off.

![Bookmarks](images/13-bookmarks.png)

Bookmarks: (1) the Bookmarks button (Ctrl+M), (2) bookmarked titles.

Playback:

| Key | Action |
|---|---|
| Space | Play / pause |
| Left / Right | Seek 5 s |
| Shift+Left / Shift+Right | Seek 30 s |
| Up / Down | Volume |
| Enter or F | Toggle fullscreen |
| Esc | Leave fullscreen; when not in fullscreen, return to the library |
| M | Mute |
| Backspace | Stop and return to the library |
| `g` | Show / hide the library overlay |

![Playback](images/08-playback.png)

Playback: (1) Library returns to the library, (2) the title being played.

Subtitles, audio tracks, speed and quality are in the uosc control bar at the
bottom of the video.

![Control bar](images/09-control-bar.png)

Control bar: (1) play/pause, (2) menu, (3) subtitles, (4) audio tracks, (5) quality, (6) speed, (7-9) shuffle
and loop, (10-12) previous, playlist and next, (13) fullscreen, (14, 15) elapsed and remaining time.

![Audio tracks](images/10-audio-tracks.png)

Audio tracks: (1) the current track, (2) the other tracks in the file. Track names are blurred.

![Subtitles](images/11-subtitles.png)

Subtitles: (1) load an external subtitle file, (2) the selected track, (3) the subtitle on screen.

When `DFX_` + `OPENSUBTITLES_` + `API_KEY` is set in the Windows user environment, Orbit Player also searches for a matching
subtitle in the background and loads it automatically when one is available. No key is packaged; without it,
playback and manual subtitle controls work as usual.

## Troubleshooting

- **"No gateway configured"**: open Settings and enter the gateway URL.
- **Gateway not reachable**: the gateway is usually only reachable on its own
  network (ISP or LAN). Check the address in a browser.
- **No posters or ratings**: TMDB may be unreachable from your network, or
  credentials you entered under Advanced were rejected; use Test connection in
  Settings, or choose "Use the built-in credentials" there.
- **New titles show no poster for a while**: after repeated TMDB errors the
  player pauses TMDB requests (1 minute at first, longer if errors continue).
  Posters already loaded stay visible, and Ctrl+R waits until the pause ends.
  Titles first seen while browsing folders get their poster once they appear on
  the homepage or in a search.
- **"Already running"**: only one instance can run at a time.
- Logs for support are in the `logs` folder listed above.

## Licences

mpv is GPL; uosc LGPL-2.1; thumbfast MPL-2.0; Node.js MIT. See
`THIRD_PARTY_NOTICES.txt` and the `licenses` folder.
