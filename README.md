# OFGH-app — OneFootball Games Hub (MVP)

A mobile-first web app that brings the **OneFootball Games Hub** to life. Built as
the MVP for validating the core value proposition in the product brief:
a single playground for football games that onboards users into the OneFootball
ecosystem and builds utility for the $OFC token.

## What's in the MVP

Screens implemented from the mockups:

1. **Splash / Landing** — "Games Hub" branding, three entry points:
   - Login with OneFootball
   - Login with Wallet
   - Play as Guest
2. **Login with OneFootball** — Apple, Email, Facebook, Google
3. **Login with Wallet** — WalletConnect, Coinbase, MetaMask, Rainbow, Trust Wallet, Argent, Ledger
4. **Welcome** — avatar, wallet address, $OFC balance, Play / Change Account
5. **Games Hub** — tile row of OFGH games, "Step Into the Games Hub" feature card, Continue Playing, Partners & Integrations
6. **Game detail** — cover art, stats, Play CTA (one screen per game in the backlog)
7. **About OFGH** — vision, goals, MVP scope, success metrics (from the working doc)
8. **Side menu** — Hub, My Account, Leaderboard, Rewards, About, Log out

Games wired into the hub (per the product backlog):

- Daily Quiz, OnePodium, Club Striker
- Football Grid, Guess the Player, Footy Connections
- OneFantasy, OnePredict
- FIFA Rivals, Roblox, Raffle (partners/integrations)

## How to run

It's a **static** app — no build step, no Node, no dependencies.

**Option A — open locally**

```bash
open index.html
```

**Option B — serve locally** (recommended; needed for the web manifest)

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

**Option C — GitHub Pages (free hosting)**

In the GitHub repo: `Settings → Pages → Source: Deploy from branch → main / root`.
The app is served from the repo root.

## Tech

- Plain HTML + CSS + vanilla JS (ES modules), hash-based router
- `localStorage` for session state (mock auth — swap for OneFootball OAuth later)
- Mobile-first, dark theme, works well in a mobile webview (the intended container per the brief)

## Structure

```
OFGH-app/
├── index.html            # entry
├── manifest.webmanifest  # PWA install metadata
├── styles/app.css        # full stylesheet
├── js/app.js             # router, views, event handlers
├── assets/favicon.svg
└── README.md
```

## Roadmap hooks (post-MVP)

The product roadmap (phases 1–3) maps onto clear integration points in the code:

- **Auth** → replace `saveSession` in `js/app.js` with real OneFootball SSO + WalletConnect v2
- **Games** → each tile in `GAMES` loads a real game by route; ready for webview / iframe
- **$OFC ledger** → the balance chip + stat panels are pre-wired for a real balance read
- **Telco onboarding** → the landing page is the hand-off surface marketed to telcos

## Credits

Product brief: OFGH MVP and Roadmap Working Document.
Built as an MVP handover to Jonathan Morley.
