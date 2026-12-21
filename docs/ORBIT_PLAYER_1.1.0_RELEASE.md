# Orbit Player 1.1.0

**Published:** 2026-12-22 · **Tag:** [`v1.1.0`](https://github.com/queenhunter/orbit-player/releases/tag/v1.1.0)

Orbit Player 1.1.0 adds local-library genre browsing and carries the verified Windows branding, playback, artwork, and uosc timeline updates.

## What changed

- Search stays above the poster grid in Movies, TV Series, and Anime.
- Expand **Genres** in the left sidebar to filter the loaded local catalogue. Multiple selected genres use AND matching; **Clear All** restores the category.
- Movie and TV genre IDs remain separate. Anime remains a Gateway category, with movie definitions for anime films and TV definitions for anime series.
- The Hero uses TMDB landscape backdrops. When a backdrop is unavailable, it falls back to the existing dark treatment. Individual media posters retain Gateway-first artwork behavior.
- The packaged uosc Timeline includes the Liquid Glow progress treatment.
- Windows launcher and playback window branding use Orbit Player identity while retaining the MPV engine.
- Optional automatic subtitle retrieval uses OpenSubtitles when an API key is configured by the user. The key is not included in the package.

## Screenshots

These are uncropped captures from the released `OrbitPlayer-Portable.zip`, extracted and run in an isolated temporary portable profile. The profile used a copy of an existing local test catalogue and artwork cache; the installed application and original test data were not changed.

![Orbit Player 1.1.0 with a landscape TMDB Hero backdrop](images/14-home-tmdb-hero.png)

![Movies with search above the poster grid and the genre browser expanded](images/15-movies-genre-browser.png)

![Movies filtered by Action with matching local titles](images/16-movies-action-filter.png)

## Downloads

All release assets are on the [GitHub v1.1.0 release page](https://github.com/queenhunter/orbit-player/releases/tag/v1.1.0):

- `OrbitPlayer-Portable.zip` — portable Windows application.
- `OrbitPlayer-Setup.exe` — Windows installer.
- `SHA256SUMS.txt` — checksums for the portable ZIP and installer.
- `orbit-mpv-20261217-af46702b05-source.tar.xz` — corresponding source archive for the bundled MPV build.

The portable archive was decompressed and its contents matched the build staging directory. The installer compiled successfully. GitHub's published asset digests matched the local portable ZIP, installer, and MPV source archive.
