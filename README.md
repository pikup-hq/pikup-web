# Pikup website

The public website at [pikup.com.ng](https://pikup.com.ng). Built with Vite, React Router and Tailwind CSS. Every page is built ahead of time into plain files.

## Run it

Needs Node 22.22 or newer.

```bash
npm install
npm run dev
```

## Check it

| Command | What it does |
| --- | --- |
| `npm test` | Logic tests |
| `npm run build` | Builds the site into `build/client` |
| `npm run test:browser` | Browser tests against the built site. Build first |
| `npm run typecheck` and `npm run lint` | Code checks |

Browser tests use the Chrome already on your computer.

## Good to know

- Facts such as the phone number, address and store links live in `app/content/facts.ts`. Change them only there.
- `npm run qr -- poster-name` makes a QR code for one poster in `public/qr/`.
- `node scripts/make-images.mjs` remakes the sharing picture and app icon. Start the development server first.
- The host must serve `build/client`, and `404.html` with a 404 status for unknown addresses.
