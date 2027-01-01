# Pikup website

The public website at [pikup.com.ng](https://pikup.com.ng). Built with Vite, React Router and Tailwind CSS. Every page is built ahead of time into plain files.

## Run it

Needs Node 22.22 or newer.

```bash
npm install
VITE_API_URL=http://localhost:5000 npm run dev
```

`VITE_API_URL` is the address of the Pikup API. Use a local one while developing. A build stops without it, and also if the API can't be reached, because blog posts are built into the site.

## Check it

| Command | What it does |
| --- | --- |
| `npm test` | Logic tests |
| `npm run build` | Builds the site into `build/client`. Needs `VITE_API_URL` |
| `npm run build:test` | The same, with a pretend API |
| `npm run test:browser` | Browser tests against the built site. Run `npm run build:test` first |
| `npm run typecheck` and `npm run lint` | Code checks |

Browser tests use the Chrome already on your computer.

## Good to know

- Facts such as the phone number, address and store links live in `app/content/facts.ts`. Change them only there.
- The forms are described in `app/lib/forms.ts`. The rules must match `utils/siteForms.js` in the API.
- The Satoshi font is downloaded when you start or build. Its licence doesn't allow a copy in a public repository.
- `npm run qr -- poster-name` makes a QR code for one poster in `public/qr/`.
- `node scripts/make-images.mjs` remakes the sharing picture and app icon. Start the development server first.

## How it goes live

AWS Amplify builds each push to the live branch with `amplify.yml`. `npm run build:host` puts the built site and the small server in `scripts/server.mjs` into `.amplify-hosting`, the layout Amplify runs. The server sends redirects, clean addresses and real 404s, and the browser tests use the same one.

The API must be live first: the build reads blog posts from it and stops if it can't. When a build stops, the site that is already live stays up.
