# fabio.earth

Personal site at [fabio.earth](https://fabio.earth), built with [Eleventy](https://www.11ty.dev/).

## Commands

Defined in [`justfile`](justfile):

```sh
just install  # npm install
just serve    # live reload at http://localhost:8080
just build    # build into _site (same as CI)
just sync     # mirror Obsidian notes tagged tech/website/hosted into notes/
just test     # run obsidian_sync pytest suite
just clean    # remove _site and obsidian_sync/_tmp
```

## Workflows

- **Notes:** Live in [`notes/`](notes/) — either authored here directly or mirrored from Obsidian via `just sync` (see [`obsidian_sync/README.md`](obsidian_sync/README.md)). `btime` sets the publish date (and `/feed.xml` order); `mtime` sorts the notes index.
- **Publishing:** Merging or pushing to `main` runs [`.github/workflows/build_eleventy.yml`](.github/workflows/build_eleventy.yml) and deploys to GitHub Pages.
- **Shared design:** `hrv.fabio.earth` loads CSS, vendor assets, and `theme.js` live from this site — check [`AGENTS.md`](AGENTS.md) before renaming paths or tokens.
