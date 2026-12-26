# ELITE VIRTUAL ARENA — Original Professional Game Script

## Core concept

একটি original, premium এবং trustworthy virtual gaming platform তৈরি করতে হবে যার নাম হবে **Global Master Casino Hub**। এটি কোনো real-money casino নয়। ব্যবহারকারী fictional virtual credits দিয়ে game rounds খেলবে, level বাড়াবে, badges unlock করবে এবং বিভিন্ন room explore করবে। Virtual credits-এর কোনো cash value থাকবে না, cash-out থাকবে না, এবং কোনো real-money wager থাকবে না।

লক্ষ্য হলো visual quality, interaction quality এবং production polish-এর দিক থেকে একটি high-end gaming app তৈরি করা—কোনো নির্দিষ্ট casino brand, game বা app-এর logo, name, code, artwork বা pixel-perfect screen copy না করে।

## Platform promise

App-এর প্রথম screen থেকেই trust তৈরি করতে হবে:

> A polished virtual arena for playful, skill-inspired game simulations.
>
> Virtual credits only · no cash value · no payouts.

এই safety message শুধু footer-এ লুকানো থাকবে না। Home, game detail, wallet, result, admin এবং profile screen-এ ছোট কিন্তু স্পষ্টভাবে থাকবে।

## Game volume

প্রথম release-এ **240টি premium virtual games** থাকবে; architecture এমন হবে যাতে catalog 300 বা তার বেশি করা যায়। প্রতিটি category-তে 60টি game থাকবে। Game names deterministic seed থেকে generate করা যাবে, কিন্তু প্রতিটি card-এর artwork, accent, icon, difficulty, theme এবং fictional player count category অনুযায়ী আলাদা হবে।

### Categories

1. **Neon Multiplier Rooms** — 60 virtual games
2. **Royal Reel Studios** — 60 virtual games
3. **Ocean Quest Arcade** — 60 virtual games
4. **Prism Wheel & Table** — 60 virtual games

## Original visual language

Visual style হবে **Midnight Aurora Arcade**—dark luxury dashboard, cinematic gradients, premium glass cards এবং controlled neon signal colors। App দেখতে polished হবে, কিন্তু flashing বা manipulative হবে না। Real casino imitation-এর বদলে একটি original sci-fi gaming arena identity থাকবে।

### Color grading system

```text
Void black:        #070910
Night navy:        #101522
Raised slate:      #182033
Electric violet:   #7657FF
Laser pink:        #FF5C96
Aurora cyan:       #55DDF6
Mint signal:       #44E0B0
Royal amber:       #FFC861
Warm coral:        #FF7C87
Primary white:     #F8F9FF
Secondary text:    #A3ACC0
Divider:           #2A3349
```

Color ব্যবহার হবে semantic ভাবে:

- Violet = primary brand এবং navigation
- Pink/coral = multiplier energy
- Cyan/mint = arcade, safe state এবং positive completion
- Amber/gold = reel, table এবং featured state
- Slate = neutral information

প্রতিটি card-এ base dark surface, subtle category gradient, thin luminous border, soft shadow এবং readable text থাকবে। Saturation high হলেও contrast ও legibility নষ্ট করা যাবে না।

## Brand system

App icon হবে GM monogram এবং four-point aurora signal। Logo কোনো real casino symbol বা money icon-এর মতো হবে না। Brand adjectives:

- Confident
- Cinematic
- Transparent

Primary copy:

> Every room has a story.

Secondary copy:

> Explore 240 virtual experiences in one arena.

## Home lobby flow

### Header

- GM logo
- `GLOBAL MASTER` wordmark
- Notification button
- `DEMO ONLY` capsule

### Hero

Headline:

> Enter the virtual arena.

Subheadline:

> Discover cinematic rooms, fictional rounds and a catalog built for play—not payouts.

Primary button:

> Explore games

Secondary button:

> Open points

### Virtual credit card

Card copy:

```text
VIRTUAL CREDITS
10,000 VC
No cash value · demo balance
```

Credit card-এর পাশে small activity sparkline থাকবে, কিন্তু কোনো real currency symbol, deposit amount বা cash-out icon থাকবে না।

### Featured banner

প্রতিদিনের featured section-এ চার category থেকে একটি hero artwork দেখাতে হবে:

- Neon city telemetry
- Jewel-toned reel chamber
- Bioluminescent ocean arena
- Futuristic prism table

প্রতিটি banner-এ UI text code থেকে বসবে, image model-এর baked-in text নয়।

### Live simulation rail

প্রতিটি live card-এ থাকবে:

- Room name
- Fictional multiplier
- Rising/steady status
- Player count
- `SIMULATED` label
- Mini curve line

Example:

```text
Nova Lift · 2.84x · 1.8k virtual players · SIMULATED
```

এই curve কোনো wagering বা bet action trigger করবে না।

## Game library

Discover screen-এ 240 game card থাকবে এবং 300+ পর্যন্ত scale করার মতো data model থাকবে।

### Controls

- Search: `Search virtual games`
- Category tabs: `All`, `Multiplier`, `Reels`, `Arcade`, `Table`
- Sort: `Popular`, `New`, `Trending`
- Optional difficulty chip: `Relaxed`, `Focus`, `Fast`

### Card anatomy

প্রতিটি card-এ:

1. Custom artwork thumbnail
2. Category accent border
3. Game icon
4. Game title
5. Fictional player count
6. `HOT`, `NEW`, `LIVE SIM` badge
7. Virtual entry cost, যেমন `25 VC`
8. `Play demo` affordance

কোনো card-এ `Win cash`, `Deposit`, `Withdraw`, `Jackpot টাকা` বা misleading payout copy থাকবে না।

## Four gameplay systems

### 1. Neon Multiplier Rooms

User একটি fictional energy curve দেখবে। Round শুরু হলে curve ধীরে বাড়বে; screen-এ multiplier, room state, virtual entry cost এবং round history থাকবে। Round শেষ হলে `Simulation complete` দেখাবে। User-এর virtual credits থেকে local demo deduction হতে পারে, কিন্তু কোনো prize cash বা payout হবে না।

### 2. Royal Reel Studios

তিন বা পাঁচটি fictional reels animate হবে। Result হবে purely simulated combination। Result copy হবে `Demo result recorded`। Reels-এ currency, real jackpot বা cash multiplier থাকবে না।

### 3. Ocean Quest Arcade

Tap timing, target selection বা lane navigation-এর মতো light skill interaction থাকবে। Score board হবে fictional। User score, session streak এবং cosmetic badge পেতে পারে। কোনো cash reward থাকবে না।

### 4. Prism Wheel & Table

Wheel, cards বা dice-inspired interface থাকবে। User round শুরু করলে fictional result দেখাবে। Game logic deterministic seed বা safe local random state ব্যবহার করতে পারে। Result-এর সঙ্গে `No cash value` label থাকবে।

## Game detail screen

Screen sequence:

1. Artwork header
2. Game title ও category
3. `DEMO ONLY` badge
4. Fictional player count
5. Virtual entry cost
6. Preview animation
7. `Start demo round` button
8. Recent fictional round list
9. Safety footer

Primary CTA:

> Start demo round

Safety footer:

> Virtual credits only. No money is wagered, won or paid out.

## Progression without gambling

Realistic long-term engagement তৈরি করতে cash reward নয়, বরং:

- XP level
- Daily virtual quest
- Cosmetic frame
- Theme unlock
- Profile badge
- Collection album
- Category mastery
- Streak meter
- Fictional leaderboard

Leaderboard label হবে `Virtual score board`; real-world prize বা financial incentive থাকবে না।

## Virtual wallet

Wallet-এর নাম হবে **Points Lab**, `Cash Wallet` নয়।

Sections:

- Current virtual credits
- XP progress
- Recent demo activity
- Daily free virtual credit claim
- Cosmetic unlock progress

Example activity:

```text
Daily arena credit       +500 VC
Nova Lift demo round      -25 VC
Ocean Quest score         +80 XP
Reel collection badge     Unlocked
```

No payment number, no bKash/Nagad account, no TrxID, no withdrawal form, no payout button।

## Profile and trust center

Profile screen-এ থাকবে:

- Fictional profile
- Play style summary
- Games explored
- Virtual score
- Badges
- Safety & fair play
- App preferences
- Demo admin preview

Trust center copy:

> This app uses fictional virtual credits only. It does not accept deposits, process withdrawals or provide cash prizes.

## Demo admin panel

Route:

```text
/admin
```

Panel title:

> Virtual Arena Control Room

Subtitle:

> Demo content and fictional activity review.

Demo admin identity label:

```text
Ayanahmedhasan9@gmail.com
```

এই email কোনো real login/password নয়। এটি শুধু mock demo identity।

Panel sections:

- Catalog overview: 240 games
- Category counts
- Featured banner selector
- Demo request queue
- Fictional user activity
- Local status toggle
- Content preview
- Safety policy card

Admin action:

> Mark demo item reviewed

Action result:

> Saved as local demo state. No funds or accounts were changed.

Real user database, wallet credit, payment verification বা cash settlement এই version-এ থাকবে না।

## Android + Chrome requirements

### Android

- Expo/React Native/TypeScript
- Portrait-first layout
- 390px phone breakpoint
- Large touch targets
- Native launcher icon
- APK build profile
- Offline-friendly static demo data

### Chrome

- Responsive `/` lobby route
- `/games` discovery route
- `/game/:id` detail route
- `/wallet` points route
- `/profile` account route
- `/admin` mock control room
- Browser refresh-safe navigation
- Desktop 3–5 column grid
- Stable visual hierarchy at 1280px width

## Motion design

Motion হবে premium এবং restrained:

- 180ms press response
- 240ms card reveal
- 1.8s gentle hero artwork drift
- 2.4s simulated curve pulse
- 220ms filter transition
- Mint confirmation for local state changes

Avoid:

- Full-screen flashing
- Fake money rain
- Red pressure countdown
- Misleading “you won” language
- Dark patterns that push payment

## Trustworthy Play Store presentation

Store listing-এ পরিষ্কারভাবে লিখতে হবে:

> Global Master Casino Hub is a virtual entertainment app using fictional credits with no cash value. No deposits, withdrawals or cash prizes are supported.

Listing assets:

- Original app icon
- 4–6 original screenshots
- Demo-only label visible
- Privacy policy
- Content rating answers
- No misleading real-money promise
- No copied casino branding

Play Store submission-এর আগে Google Play-এর current policy, age rating, gambling-related disclosure এবং local legal requirements পর্যালোচনা করতে হবে। Approval কখনো guaranteed বলা যাবে না।

## Technical architecture

- Central typed `Game` model
- Deterministic seeded catalog generator
- Category metadata with artwork, accent and copy
- Local virtual-credit state
- No secret API key in client bundle
- No payment SDK
- No production auth claim
- Mock admin state isolated from real user data
- Reusable Card, Banner, Badge, StatusChip and SectionHeader components
- TypeScript strict checks
- Android bundled assets with web-compatible fallback
- Safe error boundary and empty states

## Final quality gate

Release candidate গ্রহণযোগ্য হবে যদি:

- 240টি polished virtual game playable demo flow-এ থাকে
- architecture 300+ games support করে
- চার category-এর আলাদা artwork এবং color identity থাকে
- Android এবং Chrome দুটিতে responsive layout থাকে
- `/admin` route direct কাজ করে
- virtual credits ছাড়া কোনো money flow থাকে না
- every result screen-এ safety copy থাকে
- app crash না করে refresh ও back navigation handle করে
- `pnpm check` সফল হয়
- APK build configuration প্রস্তুত থাকে
- store listing copy demo-only boundary পরিষ্কার করে
