# claybell-net3

**Claybell Keyboards** — a dark, always-dark archive of custom mechanical
keyboards at [claybell.net](https://claybell.net).

The site is deliberately not a résumé or portfolio. It contains keyboard
photography, short build notes and the Claybell logo. There are no contact
details, social links, GitHub links, analytics or cookies.

## Stack

- [TanStack Start](https://tanstack.com/start) + TanStack Router (file-based
  routes, SSR and loaders), built with Vite and deployed as a Nitro Node server
- [Material UI](https://mui.com/material-ui/) with Emotion, using one fixed dark
  theme and CSS variables
- React 19, TypeScript and self-hosted Archivo + JetBrains Mono variable fonts
- `sharp` for build-time image optimization

## Local development

Node 24 is recommended (`.nvmrc`); TanStack Start requires Node 22.22 or newer.

```sh
nvm use
npm install
npm run dev     # http://localhost:3000
```

`npm run dev` and `npm run build` automatically run the image optimizer first.

## Project layout

```text
assets/
  keyboards/                 original keyboard photographs
scripts/optimize-images.mjs  sharp pipeline → public/images + src/generated
src/
  components/                shell, gallery cards, picture, lightbox, links
  data/keyboards.ts          the single source of truth for boards and copy
  images.ts                  typed access to the generated image manifest
  routes/
    __root.tsx               HTML shell, theme providers, header/footer, 404
    index.tsx                home — hero and three selected boards
    keyboards.index.tsx      full collection gallery
    keyboards.$slug.tsx      board detail, gallery and previous/next
  theme.ts                   MUI dark-only theme and component overrides
  styles.css                 global base styles
Dockerfile                   multi-stage build → minimal Node runtime
docker-compose.yml           production container definition
deploy.sh                    build, smoke-test, ship and restart
```

## Images

Original files live in `assets/keyboards/` and are never shipped to browsers.
`scripts/optimize-images.mjs` produces AVIF, WebP and JPEG variants at several
widths, plus a tiny inline blur placeholder, into git-ignored
`public/images/` and `src/generated/images.json`. To add a keyboard photo:

1. Put the original in `assets/keyboards/`.
2. Add a `KeyboardPhoto` entry with its filename (without extension) as
   `image`, plus alt text and a caption, in `src/data/keyboards.ts`.
3. Run `npm run images` (or just `npm run dev`).

No image service or remote CDN is used at runtime.

## Checks

```sh
npm run check      # Prettier check, image manifest, TypeScript, ESLint
npm run build      # production client + SSR + Nitro server
npm start          # serve the production build on port 3000
```

## Deployment

Production runs as a Docker container on the **webserver** SSH alias
(`webserver`, which resolves to `root@10.7.7.10`), where nginx terminates TLS
for `claybell.net` / `www.claybell.net` and proxies to `http://127.0.0.1:3000`.
The container publishes its port on loopback only; nginx is the sole entry
point.

```sh
./deploy.sh                    # build for linux/amd64, smoke-test, ship, restart via `ssh webserver`
./deploy.sh root@other.host    # same, via a different SSH target
```

From OpenCode, run `/deploy` to run the same script, or `/deploy root@other.host`
to target another host. The project command lives in
`.opencode/commands/deploy.md`.

`deploy.sh`:

1. builds `claybell-net3:latest` for `linux/amd64` (the workstation is arm64, so
   Docker Desktop emulates the build),
2. starts the image at `127.0.0.1:3999` and requires `200` from `/`,
   `/keyboards` and a board detail page,
3. requires `404` from the retired `/resume` and `/portfolio` routes — a
   broken or stale build never ships,
4. saves the image over SSH, installs `docker-compose.yml` into
   `/opt/claybell-net3`, recreates the container and verifies it answers on
   `:3000`.

The app is stateless — no database, no volumes, no `.env` — so every deploy
replaces the container cleanly. Nitro bundles the server into `.output`, so the
runtime image is Node plus those built files.

**Rollback**: restore the newest `/root/claybell.net.bak-*` over
`/etc/nginx/sites-enabled/claybell.net` on `10.7.7.10` and reload nginx. To
roll back application code, check out the previous commit and run `./deploy.sh`
again.

See `INSTALL.md` for the nginx and host notes.
