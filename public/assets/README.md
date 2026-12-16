# Assets & Media Guide

Every piece of media the site loads is referenced by an absolute `/public`-root path. Drop real files into the folders below with the exact names in **bold** and the code picks them up — no component edits needed.

Conventions used throughout:
- **Screenshots** → `PNG`
- **Videos** → `MP4` (H.264, no audio needed for the card hover clips; muted + looped in the browser)
- Files live under `public/`; a path in code of `/foo/bar.png` maps to `public/foo/bar.png`.

---

## 1. Background videos (the looping wall behind everything)

Referenced by `app/layout.tsx` inside `<video>` tags:

- `public/background-dark.mp4` — shown in **dark mode**
- `public/background-light.mp4` — shown in **light mode**

Keep the filenames exactly `background-dark.mp4` and `background-light.mp4`.
Tips: short (5–15s), muted, seamless loop, encoded as H.264 MP4 so Safari plays it.
(The old `.webm` versions only worked in Chrome/Firefox — they're now unused; safe to delete.)

---

## 2. Profile avatar

Your real photo is already in place:

- `public/assets/profile/avatar.png` ✓

Pointed at by `lib/site-config.ts` → `avatar.src` **and** hardcoded in `components/Avatar.tsx`
(`src="/assets/profile/avatar.png"`). To change the photo, replace this one file —
both layers use it. Make it square; the card crops to a circle.

The `avatar-placeholder.svg` in the same folder is now unused (you can delete it).

---

## 3. Project cards

Each project has its own folder under `public/projects/`:

| Project | Folder |
|---|---|
| restaurant-pos | `public/projects/restaurant-pos/` |
| vestra | `public/projects/vestra/` |
| smart-hair-app | `public/projects/smart-hair-app/` |
| examgen | `public/projects/examgen/` |
| restopos-web | `public/projects/restopos-web/` |

**Naming convention inside each folder:**
- `thumbnail.png` — the card screenshot (PNG). `projectCard.tsx` falls back to
  `/projects/<slug>/thumbnail.png` when no image is set.
- `placeholder.mp4` — optional hover/scroll showcase video (MP4). Set the
  `"showcaseVideo"` field to point at it.
- `project.json` — the data file. `image` and `showcaseVideo` in here override
  `lib/site-config.ts` at runtime, so you can edit `project.json` to swap media
  without touching TS.

**Status right now:**
- `examgen` — real `thumbnail.png` + `placeholder.mp4` are wired up. ✓
- `restaurant-pos`, `vestra`, `smart-hair-app`, `restopos-web` — currently only
  have `placeholder.svg`. To make a real card:
  1. Drop `thumbnail.png` (recommended 16:10 for the featured restaurant-pos,
     square for the rest) into that project's folder.
  2. (Optional) Drop a short muted `placeholder.mp4` clip into the same folder.
  3. In that project's `project.json`, set `"image": "/projects/<slug>/thumbnail.png"`
     and, if you added a clip, `"showcaseVideo": "/projects/<slug>/placeholder.mp4"`.
     (You can mirror the same in `lib/site-config.ts`, but the json wins at runtime.)
  4. The `placeholder.svg` is then unused — delete it.

---

## 4. Icons / social (already in place, no action)

- `public/icon.svg` — favicon + og image target. ✓
- `public/og-preview.svg` — Open Graph / Twitter card preview. ✓
- `public/strawhat.png` — **not referenced anywhere in the code.** If it was meant
  to be the avatar or favicon, put it where that path expects it and update the
  reference; otherwise delete it.

---

## Quick checklist

- [ ] `background-dark.mp4` + `background-light.mp4` present (MP4, not webm)
- [ ] `assets/profile/avatar.png` is your real photo
- [ ] Each project folder has a `thumbnail.png` (delete its `placeholder.svg` after)
- [ ] Optional: `placeholder.mp4` per project + `showcaseVideo` set in `project.json`
- [ ] `strawhat.png` decided (in use or deleted)
