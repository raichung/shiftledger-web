# ShiftLedger Web

**Live:** https://shiftledger-web.vercel.app
(the API is on free hosting, so the first load after a quiet spell can take a minute while it wakes up)

The Next.js frontend for [ShiftLedger](https://github.com/raichung/shiftledger), my Spring Boot API that works out pay for casual shifts and keeps an eye on the 48-hour student visa limit.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS (dark theme), deployed on Vercel

## What it does

- Sign up, or click **Try the demo** for a throwaway account with two jobs and a fortnight of sample shifts
- Log in and out, with the login token kept in an httpOnly cookie
- Add jobs with weekday, Saturday, Sunday and public holiday rates
- Log shifts, including overnight ones that finish after midnight
- **Quick log with AI:** type a shift in plain words ("worked 5 to 11 at the cafe saturday, 30 min break") and the form fills in for you to check and save
- Dashboard with every shift, paid hours and pay, plus totals
- Visa hours card for the two fortnights around today
- Shows the API's errors (like overlapping shifts) and the 48-hour visa warning

## How it works

- **The browser never calls the API directly.** Pages and server actions call it from the Next.js server, so there's no CORS setup and the API url stays private.
- **Login token in an httpOnly cookie.** JavaScript in the page can't read it, which keeps it safe from XSS. It expires after an hour, same as the token.
- **Server actions for forms.** Login, add job and log shift post straight to server functions. Errors come back to the form without losing what you typed.
- **Streaming with Suspense.** The page shell loads instantly and the parts that need the API stream in after, so a slow API doesn't block the whole page.
- **Handles a sleeping API.** The API is on Render's free plan, which sleeps after 15 minutes. The home page checks `/api/status` every 15 seconds and shows live progress while it wakes up, instead of just failing.
- **Adelaide time.** Shift times go to the API with the right offset (+10:30 or +09:30), even on the nights daylight saving changes.

## The AI quick log

On the Log shift page, the violet card sends your sentence to the API's `/api/v1/shifts/parse` endpoint, which asks Claude to read it. What comes back is only a draft:

- A green card shows what it understood (job, date, time, break, paid hours), and the form below is filled in.
- If something is missing, an amber card says what, and you fix it in the form.
- If the AI is down or rate limited, a red card says so and the normal form still works.

Nothing is saved until you press the button, and saving goes through the same API call as a hand-typed shift. The model never touches your data directly.

## Run it locally

You need Node 20 or newer, and the [API](https://github.com/raichung/shiftledger) running locally (or use the live one).

```bash
git clone https://github.com/raichung/shiftledger-web.git
cd shiftledger-web
cp .env.example .env.local   # then set API_URL, like http://localhost:8080
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
src/
├── app/
│   ├── page.tsx        home page
│   ├── api-status.tsx  live backend status, shows progress while the API wakes up
│   ├── api/status/     server route the status card asks every few seconds
│   ├── login/          login form and server actions
│   ├── signup/         sign up form
│   ├── demo/           try the demo button
│   ├── dashboard/      jobs, shifts and pay
│   ├── jobs/new/       add a job
│   └── shifts/new/     log a shift, with the AI quick log
├── components/         header, logo, icons, shared styles
└── lib/
    ├── api.ts          calls the API with the login token
    ├── session.ts      login cookie
    ├── auth.ts         sign up and log in
    ├── data.ts         user, jobs, shifts
    ├── types.ts        API response types
    ├── time.ts         Adelaide time offsets
    └── format.ts       money, dates, hours
```
