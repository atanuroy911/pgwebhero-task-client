# DocBook (website)

Doctor appointment booking for patients, doctors and an admin. The full description, roles, design decision and token storage notes are in the server repository README.

**Tech:** Next.js (App Router), React, Tailwind CSS.

## Live links
- Website: https://pgwebhero-task-client.vercel.app
- API: https://pgwebhero-task-server.vercel.app
- Admin login: _add here_

## Run it
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. Start the server first, then `npm run dev` and open http://localhost:3000

See [FILES.md](FILES.md) to find the file behind each screen.

## Google login setup
In Google Cloud Console create an OAuth client of type "Web application". Add `http://localhost:3000` and your live website address to **Authorized JavaScript origins**. Put the client id in this app and in the server.

## Deploy (for example Vercel)
Import the repository and add `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_GOOGLE_CLIENT_ID`. Next.js handles page reloads on private routes without extra settings.
