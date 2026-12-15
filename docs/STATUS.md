# Niranjan Kulkarni website — status

Site: https://parivartancreations.com (main, canonical) and https://niranjanskulkarni.com (same site).
Astro, en/hi/mr. GitHub Pages. One build, 2 repos: this one (niranjanskulkarni.com)
and `GirishMKulkarni/parivartancreations` (gh-pages branch, pushed by deploy.yml with deploy key secret `PARIVARTAN_DEPLOY_KEY`).

## Last work (2026-12-15)
- Training: 4 participant feedback videos from Cooper Corporation, Satara
  (workshop on Self Assessment, Professional Communication, Team Building).
  Files in `public/videos/feedback/cooper-corporation-feedback-1..4`. Shown on homepage.
- Podcast page: new "Popular Episodes" section, 9 YouTube episodes, most views first.
  Data in `src/data/podcasts.ts` (views copied 2026-12-15, used only for order).

## Open items
- www.parivartancreations.com gives 404 since the domain was re-saved on 2026-12-15 (main address works). Recheck; if still 404, remove and re-add the domain in the 2nd repo's Pages settings.
- Google Search Console: add parivartancreations.com, submit sitemap.
- Visitor counter API (counterapi.dev) returns 410 Gone. Counter is broken.
- `src/components/home/ShortsShowcase.astro` is untracked, has placeholder IDs, not used.
