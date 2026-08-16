# candiedbrain.com

Landing page for candiedbrain.com — an index of personal projects.

Static, hand-editable, no build step and no dependencies. Amber phosphor on warm black,
committed single theme (no light variant by design).

```
index.html          the page
404.html            custom not-found, same shell
style.css           shared stylesheet
favicon.svg         inline SVG mark
.nojekyll           serve files as-is, skip Jekyll processing
build-preview.mjs   inlines CSS -> preview.html (for Claude artifact previews only)
```

## Adding a project

Copy one `<li>` block in `index.html` and edit it. There's a comment marking the spot.

```html
<li>
  <a class="entry" href="https://example.com/">
    <span class="name">name</span>
    <span class="leader" aria-hidden="true"></span>
    <span class="desc">one short line</span>
    <span class="status live">live</span>
  </a>
</li>
```

`status` is `live` (● amber) or `soon` (○ dim). The dimmed `?` slot at the bottom is
deliberate — a hub with one tenant looks unfinished, a hub with a visible empty slot looks
like a hub. Keep it until there are three or four real entries.

## Deploying to GitHub Pages

Pages is already enabled on `main` / root, serving at
**https://davidebest.github.io/candiedbrain/**

There is deliberately **no `CNAME` file yet.** Adding one makes Pages claim
`candiedbrain.com` immediately and redirect the github.io URL to it — so if the DNS is not
in place, the site becomes unreachable rather than merely un-domained. DNS first, then
`CNAME`. To cut over:

1. Add DNS at the registrar (DreamHost). For an **apex** domain, four A records:

   ```
   A    @    185.199.108.153
   A    @    185.199.109.153
   A    @    185.199.110.153
   A    @    185.199.111.153
   ```

   Optionally the matching AAAA records for IPv6:

   ```
   AAAA @    2606:50c0:8000::153
   AAAA @    2606:50c0:8001::153
   AAAA @    2606:50c0:8002::153
   AAAA @    2606:50c0:8003::153
   ```

   And `www` as a CNAME to `davidebest.github.io`.

   > Verify these against GitHub's current Pages docs before entering them — the IPs are
   > long-stable but they are GitHub's to change, not ours.

2. Once the records resolve, add the `CNAME` file and push:

   ```bash
   echo candiedbrain.com > CNAME && git add CNAME \
     && git commit -m "Point Pages at candiedbrain.com" && git push
   ```

3. Wait for the build, then tick **Enforce HTTPS** in Settings → Pages.

**Note on repo visibility:** Pages serves from a private repo only on GitHub Pro/Team/
Enterprise. On the Free plan the repo must be public for Pages to work.

## The dex link

`index.html` currently links `dex` to **patterndex.com**, because `dex.candiedbrain.com`
does not exist yet. After the subdomain is set up, change that one `href` to
`https://dex.candiedbrain.com`. There's a comment in the markup marking it.

For the subdomain itself: add `CNAME dex → davidebest.github.io` at the registrar, and set
`CNAME` in the dex repo to `dex.candiedbrain.com`. Sequence matters — DNS first, then the
`CNAME` file, or the site is unreachable in between.

## preview.html

Not part of the site. `build-preview.mjs` inlines `style.css` into a single file because
Claude artifact previews have to be self-contained. It's gitignored; regenerate with:

```bash
node build-preview.mjs
```

## Notes

- Single theme on purpose. Every colour is stated explicitly rather than inherited, so the
  page can't borrow a host's background and break.
- Scanlines are static, not animated. The cursor blink respects `prefers-reduced-motion`.
- Everything structural is monospace; the tagline is the one serif line, because it's the
  only sentence in a human voice rather than the machine's.
- "since 2007" is from whois — registered 2007-04-04. Not a guess.
