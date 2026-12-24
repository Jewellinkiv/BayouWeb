# Bayou Bartholomew

Cloudflare Pages builds the public site from this repository. Push or merge to
`main` to publish. The Cloudflare Pages check on the commit shows the build
status and deployment URL. A failed build leaves the previous deployment live.
Use a branch for work that should stay off the production domains.

## Build locally

Use the Node version in `.node-version`. Run `npm ci`, then `npm run dev` to
preview or `npm test` to build and check the homepage. The source is in
`app/` and static files are in `public/`.

## Hosting

The [Bayou Pages project](https://bayou-bartholomew.pages.dev/) uses `npm run build:pages` with output directory
`dist/client`. The build renders the single homepage using the production
Vinext bundle and checks the referenced local files. No server-side bindings
are needed at runtime. Extend the exporter before adding more routes or
server-side functionality. Keep credentials out of the repository and public
output.

To roll back, select the previous successful production deployment in
Cloudflare Pages. Revert the offending change on GitHub before the next push
to main.

## Editing the site

Edit the content arrays and markup in `app/page.tsx` and the styles in
`app/globals.css`. The canoe video is in `public/media/canoe-family.mp4`
with captions alongside it. Its configuration is in `app/config/media.ts`.

Donorbox uses `donorboxCampaign` in `app/config/donation.ts`. Configure
emailed receipts with the processor. The receipt template in the repository
does not send email. The EIN field is optional. Leave `volunteerFormEndpoint`
empty for email contact or set it to a working form handler.

The source deck lists 364 miles. The site uses 359 river miles. Keep the
fact ribbon and route strip consistent if that number changes.
