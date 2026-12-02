# Klytos website asset kit

Put this folder (named `asset-kit/`) inside your empty project folder, then paste `PROMPT.md` into your AI coding tool.

- `projects.json`: all project content. The website reads from this file only. Search it for `confirm` to find values that still need your input.
- `images/<project-slug>/`: images cropped from the brochures (renders, floor plans, location maps, logos). Swap in originals or real photos with the same file names whenever you have them.
- `brochures/`: the brochure PDFs, renamed for the web. `tulips-brochure.pdf` is a compressed copy (1.4 MB instead of 6.7 MB).
- `PROMPT.md`: the master build prompt. Replace every `[PREFERENCE]` before pasting it.

Exact map pins: Orchid and Tulips (decoded from the brochure QR codes).
Approximate map pins: Urban Edge and Park View. Open the links in `mapLink` and copy the exact coordinates.
