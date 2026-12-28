# Dragon World

Dragon World is an offline dragon realm for iPhone and iPad, wrapped with Capacitor. Six dragons live beyond the Obsidian Gate. Bond with them in the sanctuary, fly the Ember Current through glowing rings, and train at the cliffside grounds.

## Build

- `npm ci`
- `npm run build` writes the static site to `dist/`
- `npx cap sync ios` copies `dist/` into the iOS app

## iOS

- Bundle ID: `com.dragonworld.app`
- Optional one-time unlock: `com.dragonworld.app.full` (Elder Realms Unlock), handled by the native StoreKit 2 plugin in `ios/App/App/StoreKitPaywallPlugin.swift`
- Privacy manifest: `ios/App/App/PrivacyInfo.xcprivacy`
- Release workflow: `.github/workflows/ios-release.yml` (manual dispatch). It signs with the App Store profile and uploads to TestFlight.

## Web

The site deploys to Vercel from `dist/`. Pages: `/`, `/privacy`, `/terms`, `/support`, `/marketing`.
