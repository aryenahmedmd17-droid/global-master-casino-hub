# Global Master Casino Hub — Safe Demo-Only Mobile MVP

## Scope and boundary

This replacement rebuilds the bound Expo/React Native project as a polished virtual-points gaming hub inspired by the supplied Bolt preview. It does not implement or simulate real-money settlement. There are no bKash/Nagad APIs, real payment numbers, deposits, withdrawals, cash prizes, payouts, production gambling, or live wallet credits. All requests, approval states, balances, rounds, multipliers and results are local demo UI state.

The supplied GitHub repository could not be cloned because GitHub returned `Repository not found`; implementation therefore uses the current bound project and the accessible Bolt preview as reference.

## Product architecture

- `constants/lucky-data.ts` owns typed category metadata, generated 1,000-game catalog data, featured entries, simulated live-room metrics, activity data and virtual-points formatting.
- `components/lucky-ui.tsx` owns the shared GM brand mark, demo badge, headers, buttons, game tiles, points card and safety banner.
- `app/(tabs)/index.tsx` is the lobby with featured virtual games, live multiplier rooms, category shortcuts and safety messaging.
- `app/(tabs)/games.tsx` is the searchable/filterable 1,000-game discovery library, rendered as a responsive two-column catalog with generated category artwork.
- `app/(tabs)/wallet.tsx` is the virtual-points wallet with fictional bonus slabs and local request feedback only.
- `app/(tabs)/account.tsx` is the demo profile and navigation to the mock admin review preview.
- `app/game/[id].tsx` is the simulated game detail surface, including crash curve visuals and fictional round results.
- `app/admin.tsx` is a clearly labeled mock request-review console; its review buttons never credit funds.
- `app/_layout.tsx` and `app/(tabs)/_layout.tsx` own stack/tab routing and branded navigation.

## Design direction

Three possible directions were considered: casino noir with neon chrome (0.07), editorial sports-book minimalism (0.04), and **aurora arcade control room (0.89)**. The selected direction uses a dark control-room canvas with violet, cyan, coral and amber signal colors.

- **Design movement:** Aurora arcade control room: premium dark surfaces, luminous signal colors and compact operational readouts.
- **Core principles:** make the virtual-only boundary obvious; keep the primary action one thumb away; use data-like status chips to explain simulated state; give every category a distinct color signal.
- **Color philosophy:** near-black surfaces reduce visual noise; violet owns the brand; mint communicates safety and completed demo state; coral/amber/cyan distinguish live-room signals without implying monetary value.
- **Layout paradigm:** stacked mobile dashboard with horizontal live-room rail, two-column game tiles and full-width safety notices rather than dense tables.
- **Signature elements:** GM monogram mark, live multiplier cards with rising curve line, and capsule-shaped DEMO ONLY labels.
- **Interaction philosophy:** taps reveal a fictional state change, not a transaction; every interactive surface reinforces “simulation” or “virtual points”.
- **Animation:** use restrained press-scale feedback and optional live-room motion only; no autoplay spectacle that could obscure the demo boundary.
- **Typography system:** system sans with heavy display weights for game names and compact uppercase labels for operational metadata.
- **Brand essence:** a premium virtual-play discovery hub for exploring many game concepts safely; confident, precise, energetic.
- **Brand voice:** short, clear and operational. Example lines: “Every game. One virtual arena.” and “No cash value · demo balance.”
- **Wordmark & logo:** GM monogram inside a violet rounded tile, with a mint four-point signal mark.
- **Signature brand color:** `#7B61FF` electric violet.

## Runtime and build decisions

The fixed Expo/React Native/TypeScript starter is retained. Existing dependencies are reused. The app remains portrait-first, supports Expo web preview, and keeps the existing server/runtime ports. The app metadata, native icons, package name and build-ready APK profile are updated for Global Master Casino Hub.
