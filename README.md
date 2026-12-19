# Anclave landing

The Anclave website. It builds from the GitHub API: every public, non-archived, non-fork repository of `anclavehq` becomes a project, plus the repositories listed in `EXTRA_REPOSITORIES` (`src/projects/config.ts`). A GitHub Action rebuilds and deploys it to GitHub Pages every day.

## Project sheet

A repository can add `.github/anclave.json` to control how it appears. Every field is optional.

```json
{
  "label": "Hangar",
  "color": "#111111",
  "on": "#ffffff",
  "leaf": "#ffffff",
  "logo": "logo.svg",
  "homepageLabel": "Docs"
}
```

- `label`: displayed name; defaults to the repository name.
- `color`: band and label colour; defaults to a colour derived from the name.
- `on`: text colour on `color`; defaults to black or white, whichever contrasts more.
- `leaf`: background of the arch behind the logo; defaults to white.
- `logo`: an SVG file next to the sheet in `.github/`; defaults to the first letter of the label.
- `homepageLabel`: `Website` or `Docs`, the label of the homepage button.

An invalid sheet fails the build, so the deployed site stays on the last good version.

## Development

```sh
npm ci
npm run dev
```

Set `GITHUB_TOKEN` to raise the API rate limit.
