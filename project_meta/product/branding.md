# Branding

Tethr white-label (PR #1). Customers never see "wacrm".

## Brand

- Name: **Tethr**
- Brand blue: **#352FFF** (`oklch(0.494 0.285 270)`)
- Logo: two linked figures (the brandmark), plus the "TETHR" wordmark.
  The source files are Stephen's `Tethr_Teams_*.png` exports.

## Assets in the repo

| File | Use |
|---|---|
| `public/brand/tethr-icon.png` | 512px app icon: white mark on a blue tile |
| `public/brand/tethr-mark-blue.png`, `tethr-mark-white.png` | Transparent brandmark |
| `public/brand/tethr-logo-blue.png`, `tethr-logo-white.png` | Transparent stacked logo (mark and wordmark) |
| `src/app/icon.png`, `src/app/apple-icon.png` | Favicon and iPhone home-screen icon |

The transparent files were cut from flat-colour PNGs. If an SVG of the
logo becomes available, swap it in for sharper edges.

## Where the branding lives in code

- `src/components/brand-mark.tsx`: the icon in the sidebar and on the
  login, signup and forgot-password screens.
- `src/app/layout.tsx`: page titles ("… — Tethr").
- `src/app/globals.css` and `src/lib/themes.ts`: the `tethr` colour theme,
  which is the default. Users can still pick the other colours.
- `messages/{en,es,ko,pt}.json`: every user-facing "Tethr". Korean
  particles are adjusted for the name (Tethr는 / Tethr가 / Tethr로).
- `src/app/api/account/invitations/route.ts`: the invite-link fallback is
  `https://tethr.team`.

## Licence

WaCRM is MIT-licensed. Keep the original copyright notice in `LICENSE`.
Everything else can be rebranded.
