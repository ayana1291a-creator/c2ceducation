# Campus to CEO — Institute Website

Website for **Campus to CEO**, a skills training institute in Bhajanpura, North East Delhi offering Digital Marketing, Graphic Design and Web Development courses.

Built with React + Vite + TypeScript + Tailwind CSS. Fully animated: scroll reveals, custom cursor, rotating hero text, count-up stats and a skills marquee.

## Contact shown on the site

- Phone: +91 98910 66751
- Area: Bhajanpura, North East Delhi
- Instagram: @campustoceoinstitute
- Website: campustoceo.in

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Host on Cloudflare Pages (free)

1. Push this repo to GitHub (already done if you are reading this there).
2. Go to https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select this repo (`c2c`) and branch `main`.
4. Use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Cloudflare gives you a free `*.pages.dev` URL; you can attach a custom domain later in the same dashboard.

Every future push to `main` redeploys the site automatically.
