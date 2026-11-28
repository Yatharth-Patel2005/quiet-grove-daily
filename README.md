# Quiet Grove

A browser-based wellbeing journal with mood check-ins, a seven-day overview, and three short guided practices. [Open Quiet Grove](https://quiet-grove-daily.vercel.app).

## Using the app

Choose a mood on the Today tab and optionally add a note. Open Journal to write a longer reflection, revisit earlier entries, or delete an entry. In Practices, choose a one-minute breathing timer, a grounding exercise, or a three-prompt reflection.

## Prerequisites and local setup

Use a modern browser with JavaScript and local storage enabled. To run the site on your computer, download or clone the repository, open a terminal in its root, and start a local server with Python 3:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

On Windows, you can use `py` in place of `python`. Open [localhost:8000](http://localhost:8000). Press Ctrl+C to stop. All app assets are included. There are no package installation steps, API keys, or database credentials.

## Project files

| Path | Purpose |
| --- | --- |
| public/index.html | App entry point and navigation shell |
| public/app.js | Mood check-ins, journal storage, guided practices, and navigation |
| public/style.css | Responsive layouts and reduced-motion styling |
| public/grove.svg | Illustrated landscape on the dashboard |
| vercel.json | Static hosting configuration |

## Privacy

Entries are saved in local storage for the current browser profile and site address. Anyone with access to that profile can read them. Clearing site data removes them. The repository contains the application code and artwork only.

## Deployment

Serve the public/ folder with a static host. On Vercel, use the repository root as the project root. The included configuration selects public/ as the output directory. No build step is needed.
