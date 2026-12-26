# Global Master Casino Hub — Portable Live Package

এই ZIP package-এ safe demo-only virtual gaming platform-এর source code এবং pre-built Chrome web bundle—দুটিই আছে। একজন developer বা hosting provider package খুলে web version live করতে পারবেন এবং Android APK build করতে পারবেন।

## খুব গুরুত্বপূর্ণ সীমা

এই project-এ বাস্তব টাকা বা gambling ব্যবস্থা নেই:

- Real-money deposit নেই
- bKash/Nagad live API নেই
- Withdrawal বা cash payout নেই
- Real referral commission নেই
- Live wallet settlement নেই
- Admin panel real financial control দেয় না
- Virtual credits-এর কোনো cash value নেই

`app/admin.tsx`-এর Admin screen হলো mock/demo control room। এটি fictional request review এবং local demo state দেখায়। কোনো real user balance বা টাকা পরিবর্তন করে না।

## বর্তমান live demo

Chrome demo lobby:

https://luckyhub-zdxgpmzp.manus.space

Demo admin route:

https://luckyhub-zdxgpmzp.manus.space/admin

## ZIP-এর ভিতরে কী আছে

- `app/` — Lobby, Discover, Points, Profile, game detail এবং `/admin` routes
- `components/` — reusable UI components
- `constants/` — generated virtual game catalog ও category data
- `assets/images/` — app icon ও premium category banners
- `server/` — minimal API server এবং `/api/health` endpoint
- `Dockerfile` — container deployment-এর জন্য
- `eas.json` — Android APK build profile
- `package.json` ও `pnpm-lock.yaml` — dependencies ও scripts
- `web-dist/` — pre-built Chrome web bundle; static hosting-এ upload করার জন্য
- `README_DEPLOY_BN.md` — এই setup নির্দেশিকা

## মোবাইলে ZIP download

1. ZIP link-এ tap করুন।
2. Chrome বা phone-এর download prompt-এ `Download` চাপুন।
3. Files app → Downloads folder খুলুন।
4. ZIP file-এ tap করে `Extract` বা `Unzip` নির্বাচন করুন।
5. Extract করা folder-টি developer/hosting provider-কে দিন।

ZIP download করলে শুধু একটি `.zip` file download হবে; project-এর files আলাদা আলাদা করে download হবে না।

## সবচেয়ে সহজ Chrome live করার পদ্ধতি

Hosting provider-কে extracted `web-dist/` folder দিন এবং বলুন:

> এই folder-টি static website হিসেবে publish করুন এবং SPA fallback চালু করুন, যাতে `/`, `/games`, `/wallet`, `/account`, `/game/:id` এবং `/admin` route refresh-এর পরও কাজ করে।

`web-dist/index.html` থাকলেই static hosting শুরু করা যায়। Domain, SSL এবং hosting account provider-এর মাধ্যমে সেট করতে হবে।

## Developer দিয়ে full source live করার পদ্ধতি

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm exec expo export --platform web --output-dir dist/public
```

তারপর `dist/public/` static host-এ publish করতে হবে। API দরকার হলে Dockerfile ব্যবহার করুন:

```bash
docker build -t global-master-casino-hub .
docker run --rm -p 3000:3000 -e PORT=3000 global-master-casino-hub
```

Health check:

```text
GET /api/health
```

## Android APK build

```bash
pnpm install --frozen-lockfile
pnpm check
npx eas-cli@latest build --platform android --profile preview
```

`eas.json`-এর `preview` profile installable APK তৈরি করে।

## Admin panel

Chrome live URL-এর শেষে লিখুন:

```text
/admin
```

Demo identity label হিসেবে `Ayanahmedhasan9@gmail.com` দেখা যেতে পারে। এটি password, authentication credential বা real admin account নয়। কোনো token, password বা secret এই ZIP-এ রাখা হয়নি।

## Production warning

Real-money payment, cash payout বা gambling চালু করতে licensed legal/compliance adviser, KYC/AML provider, age verification system এবং authorised payment provider প্রয়োজন। এই ZIP সেই real-money functionality দেয় না।
