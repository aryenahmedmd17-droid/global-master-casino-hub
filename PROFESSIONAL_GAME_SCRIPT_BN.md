# Global Master Casino Hub — Professional Game Build Script

## ব্যবহার

এই script-টি Bolt, Manus, Expo, React Native, React বা অন্য কোনো AI coding tool-এ product brief হিসেবে ব্যবহার করা যাবে। লক্ষ্য হলো Android app এবং Chrome web preview—দুই জায়গায় একই polished experience তৈরি করা। কোনো নির্দিষ্ট third-party app-এর logo, artwork, code বা pixel-perfect layout কপি করা যাবে না; বরং original Global Master Casino Hub branding-এর অধীনে একই ধরনের premium production quality তৈরি করতে হবে।

## Product identity

অ্যাপের নাম হবে **Global Master Casino Hub**। এটি হবে একটি safe demo-only virtual gaming arena যেখানে ব্যবহারকারী বিভিন্ন fictional game room explore করবে, simulated rounds দেখবে এবং virtual points দিয়ে UI flow পরীক্ষা করবে। প্রতিটি গুরুত্বপূর্ণ screen-এ `DEMO ONLY`, `VIRTUAL POINTS` এবং `NO CASH VALUE` label স্পষ্ট থাকবে।

বাস্তব টাকা, bKash/Nagad payment, deposit, withdrawal, payout, cash prize, live wallet settlement, real TrxID verification বা production gambling যোগ করা যাবে না। Demo admin panel কেবল local/mock request review দেখাবে এবং কোনো balance credit করবে না।

## Visual direction

Visual style হবে **Aurora Arcade Control Room**—একটি premium dark gaming dashboard যেখানে midnight background, luminous violet surfaces, cyan signal lights, coral crash curves এবং amber table accents থাকবে। UI হবে cinematic কিন্তু পরিষ্কার; অতিরিক্ত flashing, misleading win animation বা real-money impression তৈরি করা যাবে না।

### Brand palette

```text
Midnight background: #080A12
Deep panel:         #121625
Raised panel:       #1A2032
Electric violet:    #7B61FF
Soft violet:        #C4B9FF
Mint success:       #46E0B0
Amber table:        #FFC86B
Coral crash:        #FF7895
Cyan arcade:        #53D9F6
Primary text:       #F7F8FF
Muted text:         #9FA8BE
Divider:            #283149
```

Dark background-এ card separation-এর জন্য subtle border, 18–24px radius, soft inner glow এবং restrained shadow ব্যবহার করতে হবে। Primary CTA হবে electric violet; status color category অনুযায়ী পরিবর্তিত হবে।

## Home lobby

Home screen খুললে প্রথমে compact GM logo, app name, notification icon এবং `DEMO ONLY` badge দেখা যাবে। Hero heading হবে:

> Every game. One virtual arena.

Subheading হবে:

> Explore a massive catalog of simulated crash, reels, arcade and table experiences.

এর নিচে একটি prominent `1,000 VP` virtual points card থাকবে। Card-এ `No cash value · demo balance` লেখা থাকবে। কোনো currency symbol বা real deposit CTA ব্যবহার করা যাবে না।

Hero section-এর পরে একটি cinematic featured banner থাকবে। Banner-এ category artwork, short title, one-line description এবং `Browse the library` CTA থাকবে। Bannerটি text-safe dark gradient overlay সহ responsive হবে।

তারপর horizontal live-room rail:

- Orbit Rush — 2.14x — coral
- Neon Climb — 3.82x — amber
- Rocket Rise — 5.14x — cyan

প্রতিটি multiplier-এর পাশে `SIMULATION` বা `RISING · SIMULATED` status দেখাতে হবে। Curve animation purely decorative হবে এবং কোনো real betting action থাকবে না।

## Game library

Discover screen-এ:

- Search field: `Search 1,000 virtual games`
- Filter pills: `All games`, `Crash`, `Slots`, `Arcade`, `Table`
- Header: `1,000 games available`
- Sort chip: `Popular`
- Two-column responsive card grid

প্রতিটি card-এ থাকবে:

1. Custom category artwork thumbnail
2. Category color overlay
3. Game icon
4. Game title, যেমন `Orbit Rush 01`
5. Fictional player count, যেমন `1.2k playing · virtual`
6. `HOT`, `NEW` অথবা `LIVE SIM` badge
7. Clear category label

Card press করলে game detail screen খুলবে। Mobile-এ card width screen-এর প্রায় 44–47% হবে; desktop Chrome-এ 3–5 column পর্যন্ত expand হবে।

## Category artwork system

চারটি original visual world তৈরি করতে হবে:

### Live Multiplier Crash

Coral এবং magenta neon telemetry curve, dark futuristic room, rising energy trail, glass particles, cinematic depth। কোনো money icon, betting chip বা cash imagery থাকবে না।

### Slot Machines & Lucky Reels

Violet, sapphire এবং gold reel-inspired fantasy artwork, luminous symbols, velvet-dark depth, premium arcade finish। কোনো jackpot money bag বা currency sign থাকবে না।

### Fishing & Arcade

Cyan ও mint underwater arcade world, glowing reef, stylized fish, energy trails এবং playful motion।

### Spin Wheel & Table

Amber এবং electric violet palette, abstract luminous wheel, geometric card shapes, polished table-light reflections।

সব artwork-এ readable text embed করা যাবে না; UI text code থেকে render করতে হবে। Android build-এর জন্য local bundled JPG/PNG asset এবং web preview-এর জন্য compatible fallback রাখতে হবে।

## Game detail screen

প্রতিটি game detail screen-এ থাকবে:

- Back button
- `DEMO ONLY` badge
- Large artwork header
- Game title এবং category
- Fictional player count
- Virtual cost, যেমন `0 VP` বা `25 VP`
- Category-specific preview
- Crash game-এর জন্য rising curve visual
- Slot game-এর জন্য fictional reel preview
- Arcade game-এর জন্য target/score preview
- Table game-এর জন্য wheel/card preview
- Primary CTA: `Start demo round`
- Safety line: `Virtual points only · nothing is charged or paid out.`

CTA চাপলে local simulated state change হবে। কোনো server wallet update, payment request বা cash result হবে না।

## Points wallet

Wallet screen-এর title হবে `Your points`। Balance card-এ `1,000 VP` দেখাবে। Wallet screen-এ safety card থাকবে:

> This is a virtual points sandbox. No deposits, withdrawals, payment numbers, or cash value are connected.

Demo bonus slabs visual-only:

- 200 VP → +20 VP
- 500 VP → +75 VP
- 1,000 VP → +200 VP

Button label হবে `Simulate +500 VP`, কখনো `Deposit`, `Cash in`, `Withdraw money` বা payment number ব্যবহার করা যাবে না। Activity list-এ `Virtual points bonus`, `Demo round`, `Simulated result` ধরনের local entries থাকবে।

## Account screen

Account screen-এ fictional demo profile থাকবে। Copy:

> Enter the demo arena
>
> Use a fictional profile to explore every screen. No live account is created.

Profile actions:

- Continue in demo mode
- Log out of demo
- Safety & fair play
- App preferences
- Admin preview

Footer copy:

> Production authentication, payments and age verification are not connected.

## Demo admin panel

Admin route হবে `/admin`। এটি real admin system নয়; screen header-এ `Preview console` এবং `Mock admin access only` দেখাতে হবে। Demo identity label হিসেবে ব্যবহার করা যেতে পারে:

```text
Ayanahmedhasan9@gmail.com
```

কিন্তু এটি password, real account বা authentication নয়—UI label হিসেবে দেখাতে হবে।

Admin screen-এ থাকবে:

- Test requests count
- Demo approved count
- 1,000 catalog games count
- Simulated request queue
- Request ID
- Fictional demo user
- Virtual points amount
- Pending/Approved state
- `Mark demo request reviewed` action

Action-এর পরে copy হবে:

> Recorded as a local demo state only.

Footer:

> No real funds are credited by this button.

## Navigation

Bottom navigation:

- Lobby
- Discover
- Points
- Profile

Navigation tab সব screen-এ consistent থাকবে। Admin screen থেকে back button থাকবে। Browser refresh করলে app safely home route-এ ফিরে আসবে; `/admin` route direct open করা যাবে।

## Responsive behaviour

### Android

- Portrait-first layout
- 390px width-এ clean rendering
- Large thumb-friendly CTA
- Bottom tab bar fixed
- Card grid two columns
- Safe-area padding

### Chrome desktop

- Maximum content width 1,180–1,280px
- Responsive 3–5 column game grid
- Side padding 28–48px
- Hero banner wide format
- Bottom tabs desktop-এ compact top navigation-এ রূপান্তর করা যেতে পারে
- `/` game lobby এবং `/admin` mock admin route direct URL support করবে

## Motion and interaction

Animation হবে subtle ও premium:

- Card press scale: 0.98
- CTA press opacity: 0.9
- Hero artwork slow parallax বা gentle drift
- Crash curve slow loop
- Filter change fade/slide
- Admin status update small mint confirmation

কোনো flashing neon, fake jackpot explosion, countdown pressure বা deceptive win effect ব্যবহার করা যাবে না।

## Technical requirements

- TypeScript strict mode
- Reusable typed data model
- Category metadata central constants-এ
- 1,000 game entries generated from deterministic seeds
- Local bundled artwork for Android
- Relative managed-storage fallback for web preview
- No secrets in client code
- No payment SDK
- No real wallet settlement
- No production admin authorization claim
- Error-safe route handling
- Accessible button labels and readable contrast
- APK build-ready Expo configuration
- Chrome preview-ready web rendering

## Final acceptance criteria

Buildটি সম্পূর্ণ হলে:

1. Android app-এ Global Master Casino Hub lobby খুলবে।
2. Chrome preview-এ `/` route-এ একই lobby দেখা যাবে।
3. `/admin` direct route-এ mock admin review screen খুলবে।
4. Discover screen-এ 1,000 virtual games দেখা যাবে।
5. চারটি category আলাদা color ও artwork পাবে।
6. Game cards plain placeholder-এর মতো দেখাবে না।
7. সব screen-এ DEMO ONLY এবং NO CASH VALUE boundary দৃশ্যমান থাকবে।
8. কোনো real-money payment, payout বা cash settlement feature থাকবে না।
9. `pnpm check` সফল হবে।
10. Android APK build profile এবং Chrome Preview দুটোই প্রস্তুত থাকবে।
