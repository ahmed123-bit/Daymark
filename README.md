# Daymark
Personal 90-day coding, gym and Deen tracker • December 21, 2026 through March 20, 2027.

## Start locally

1. Extract the ZIP and open the directory containing package.json in VS Code. Install Node.js 22.12+ or 24 LTS with npm.
2. In the terminal run `npm install` once with internet access. Keep the resulting package-lock.json for reproducible installs.
3. Run `npm run dev` and open the localhost URL printed by Vite. This is the editing preview. Service worker registration is reserved for production.
4. Run `npm test` to check dates, scheduling, notification rules and backup validation.
5. Run `npm run build` then `npm run preview`. Visit the localhost URL shown. Use this build for installation, system notifications and offline tests. The build script appends the asset list to the service worker. Running vite build alone skips that step.

## Quick local preview without npm

The included dist folder is a prebuilt fallback with system fonts and equivalent grid CSS. With Python installed, run `python -m http.server 4173 --bind 127.0.0.1 --directory dist` and visit http://localhost:4173. Stop it with Ctrl+C. Rebuilding with npm replaces this fallback with Tailwind and locally bundled variable fonts.

## Deploy with Vercel

1. Put the extracted source files in your own GitHub repository. Keep package.json at the root. Exclude node_modules, dist, backup files and any private documents.
2. Sign in at https://vercel.com/new and choose your personal Hobby account for free personal use. Import the repository.
3. Choose Vite. Set the build command to `npm run build`, output directory to `dist` and install command to `npm install`. No environment variables are required.
4. Deploy. Open the production HTTPS address on your phone. Keep using this address because storage is separate for each hostname, browser and port.
5. In Android Chrome use the browser menu and Install app or Add to Home screen. On iPhone use Safari, Share, Add to Home Screen and open the installed app.
6. Allow the first online load to finish. Reload, turn on airplane mode and reopen the app. Check off a block, reload again and verify it stays checked.

Vercel references — https://vercel.com/docs/frameworks/frontend/vite and https://vercel.com/docs/plans/hobby

## Daily use

- Start at Routine. The five clock times are editable examples, not local azan calculations. Set each time, confirm and check for overlaps. Zuhr starts with the 60-minute end of the PDF range. Automatic blocks follow the preceding block. Fixed blocks retain their start when reordered. Adjust any warnings, including blocks ending past midnight.
- Use Today to move between days. Tap the date to return to today. Before Dec 21 the app permits practice check-ins without advancing Day 1.
- The four scheduled coding blocks total 5.5h. Their completion credits Learn, Practice and Build (including polish). The PDF monthly goals total 5h. Type a decimal hour amount to override each category for a day. Clear the field to resume automatic credit.
- Record the five prayers, two Quran sessions and workout separately. On Sunday check Gym for the walk. The final coding block includes Git Push. Bad Day Mode is per selected date. It sets practice to 30 minutes and makes other coding optional. Normal daily streaks require 5 hours, Git Push and the noncoding checks. Bad days require half an hour and the noncoding checks. An unfinished current day preserves yesterday’s streak until midnight.
- Routine edits save as you type. Use the Roadmap edit button for project titles, focus and targets. Reset restores the PDF plan and sample settings after confirmation. Recorded days and milestone checks stay.
- Export JSON under Routine regularly and store a private copy outside the browser. Import replaces all settings and history after confirmation. It cannot grant notification permission. No cloud sync or account is included. Clearing site storage can erase all local records.

## Test reminders

1. Use the installed HTTPS build or production localhost preview. Open the bell, enable reminders, allow notifications and tap Send test alert. If blocked, allow notifications for the site in browser and OS settings. In-app banners remain available without permission.
2. Confirm prayer times. Add a temporary block with a fixed start two minutes ahead, duration one minute and reminders enabled. Choose a time outside quiet hours and Maghrib. Keep Daymark open and the phone awake.
3. Wait for the start banner. Dismiss it with × without marking complete. At the end, choose Done and verify Today updates. Repeat with Snooze and Skip. Snooze becomes due after 15 minutes on the same day. Some systems show fewer action buttons. Tap the notification or use the in-app actions.
4. Move the evening recap a few minutes ahead to test pending habits and tomorrow’s milestone. Remove the test block and restore your preferred recap time.

Scheduling runs in the active page. Background throttling, sleep or closing the app can prevent reminders. The worker caches files, displays notifications and handles supported actions even when the page closes after delivery. It cannot wake itself reliably at a precise time. Reliable closed-app scheduling needs a separate push subscription service and scheduled sender, neither included here. No schedule or habit data is sent to a server.

## Code map

- src/data/roadmap.js — PDF defaults and separately identified sample timing choices
- src/model.js — local calendar, timeline, progress and backup checks
- src/notifications.js — reminder and quiet-hour rules
- src/main.jsx, Today.jsx, Editors.jsx and Stats.jsx — app and four screens
- public/db.js — IndexedDB transactions shared with public/sw.js
- public/manifest.json and PNGs — install metadata
- cache.mjs — production precache list

