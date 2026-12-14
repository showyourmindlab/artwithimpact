# Art With Impact homepage

Next.js single-page site. It deploys to https://artwithimpact.vercel.app automatically on every push to `main` (Vercel).

## Bilingual content (Korean / English): required

The site has a KO/EN toggle. **Every piece of content you add or change must exist in both Korean and English.**

- All visible text lives in `src/app/page.tsx` as `{ ko, en }` pairs (type `L`).
  - Shared UI strings are in the `ui` object.
  - Section data (`committee`, `programs`, `impacts`, `videoPlaylists`) use `L` fields.
  - Render text with `t(...)`. Never hard-code Korean or English text in JSX.
- If only one language is provided, write the other yourself. Then tell the user the wording you chose, especially romanized names, project titles, and venue or organization names, so they can review it.
- Before asking to push, check both languages in the browser.
  - The toggle is at the top right.
  - `?lang=en` opens the English version.
  - The visitor's choice is saved in localStorage under `awi-lang`.

## Build

- Next.js requires Node.js >= 20.9. On this machine the nvm default is Node 16, so build with `PATH=/usr/local/bin:$PATH npm run build`.
- Ask the user before pushing to `main`, since every push goes live.
