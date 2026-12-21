# Readouts

A zero-dependency reader for weekly country readouts, served by GitHub Pages.

- `index.html` – the reader (no outside scripts, fonts or logins)
- `sw.js`, `manifest.webmanifest`, `icon-*.png` – offline support and Home Screen icon
- `weeks/YYYY-MM-DD.md` – one Markdown file per week, named for the week's first day
- `weeks.json` – the list of weeks: `{"file", "start", "title"}`, newest first

## Adding a week

1. Add `weeks/<start date>.md`. First line `# Readouts, <range>`, then `## Country` per country and `### Section` per section.
2. Add an entry to the top of `weeks.json`, for example `{"file": "2026-12-21.md", "start": "2026-12-21", "title": "Dec 21–27, 2026"}`.
3. Commit and push. Pages republishes in a minute or two.
