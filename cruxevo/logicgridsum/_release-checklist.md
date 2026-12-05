# Cruxevo: Killer Sudoku Android legal release checklist

Created 2026-12-05. Internal file: the leading underscore excludes it from Jekyll page generation. Public HTML describes the current implementation. Publishing these documents is not app-release or legal-compliance evidence.

## Routes

- Directory: `cruxevo/logicgridsum/`, copied from `cruxevo/lumengrid/` (the latest series layout, with Italian pages); the text follows the Sudoku app.
- `index.html`: app-specific legal landing page.
- `privacy.html` / `terms.html`: English first, Japanese at `#ja`.
- `privacy.<locale>.html` / `terms.<locale>.html`: zh-Hant, es, de, fr, pt-BR, ko, it.
- `language.js`: allowlisted `?lang=` routes with English fallback.
- Public routes: `https://kenjineer-code.github.io/cruxevo/logicgridsum/privacy.html` and `/terms.html`.

## Source of truth

- App repository `kenjineer-code/logic_grid_sum`, `assets/legal/*.json`. Terms v1 2026-10-04, privacy v4 2026-12-05, the same versions as the other series apps.
- The text equals the Sudoku app's (`cruxevo/nanpure/`) except the app name and the privacy date.
- Titles follow the app's Android `app_name`: Japanese Cruxevo：キラーナンプレ; Korean Cruxevo: 킬러 스도쿠; Traditional Chinese Cruxevo: 殺手數獨; German Cruxevo: Killer-Sudoku; French Cruxevo : Killer Sudoku; all other languages Cruxevo: Killer Sudoku.
- Every app document line was checked to appear in the matching page text (2026-12-05); only list bullets and mailto link formatting differ.

## Remaining

- [ ] The shared legal and operational gates in `cruxevo/nanpure/_release-checklist.md` apply equally to this app.
- [ ] Verify the deployed URLs, then register the privacy policy URL and declarations in Play Console.
