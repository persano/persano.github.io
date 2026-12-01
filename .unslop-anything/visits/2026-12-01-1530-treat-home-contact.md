Dr. Unslopovich's treatment
Verdict: In every language, on phones 360px and wider, the Play badge now shows up before the cookie banner does, the feature list talks about playing instead of Jetpack Compose, and the gallery is made of real buttons. What's left is copy the owner has to decide on.

Case: Light. Kept the palette, type, layout and antique theme, and fixed only the findings from 2026-12-01-1126-home-contact.md.
Scope: Home (/) and Contact (/geohist/contact.html). The header icon also changed on guide, changelog and privacy.

## Scores

| | Before | After |
|---|---|---|
| Task path | 2 | 3 |
| Truth | 4 | 4 |
| Native fit | 3 | 4 |
| States | 3 | 3 |
| Access | 2 | 4 |
| Specificity | 2 | 3 |
| **Total** | **16/24 Outpatient** | **21/24** |

## Lighthouse (local, headless Edge, simulated throttling)

These are the first-pass numbers. They were re-run after all edits: see 2026-12-01-1745-all-pages.md.

| Page | Perf | A11y | BP | SEO | LCP |
|---|---|---|---|---|---|
| Home, mobile | 96 → 97 | 94 → 100 | 100 | 100 | 2.7s → 2.6s |
| Home, desktop | 100 | 97 → 100 | 100 | 100 | 0.6s → 0.5s |
| Contact, mobile | 99 | 100 | 100 | 100 | 2.3s → 2.1s |
| Contact, desktop | 100 | 100 | 100 | 100 | 0.5s → 0.4s |

- Fixed: the `list` failure (ul > li role=button) and the `target-size` failure (8px gallery dots).
- Still failing, all hosting or build issues outside this treatment's scope: unminified CSS and JS, unused CSS, cache headers (GitHub Pages), render-blocking base.css, and screenshot WebP sizes.

## Changes

**Mobile hero and task path**
- A ≤640px block shrinks the icon from 112 to 72px and tightens the gaps.
- At 375×812 in English, the Play badge moved from y=759–833 (below the fold, under the banner) to y=512–586, which is clear of the banner (627+).
- Follow-up, same day: the badge now moves directly under the tagline on phones (`display: contents` with `order`, and the same Tab order), with a tighter consent banner and smaller top padding.
  - At 375×812 and 360×640 the badge clears the open banner in all 20 languages.
  - At 320×568 (first-generation iPhone SE) it is still covered.

**Copy**
- The seven feature strings were rewritten in all 20 languages, describing the eight modes, streaks, offline play and free-to-play.
- In 19 dictionaries, the mode list in trivia.1 is built from each language's existing guide.modes names.
- A FAQ sentence ("All game progress … saved locally …") repeated in three answers now appears only in the progress answer.
- The contact error now reads "Your message couldn't be sent — write to santiagopostorivo@gmail.com." In ja and zh, the email was left out because i18n-keycheck bans "." outside digit pairs, and an email address cannot pass that rule.

**Layout**
- The feature bento cards became a flat two-column list using hairline rules and native markers.
- It uses CSS columns, so the one-bullet groups pack without empty cells. This came from the fresh-look reviewer.

**Headings**
- The feature group titles changed from h2 to h3, under the section h2.

**Color and effects**
- The h1 uses solid parchment (#eadaba) instead of gradient text.
- Gold glows were removed from about 15 surfaces and kept on the Play badge hover only.
- The hover lift on the non-interactive hero icon was removed.
- Glass blur was removed from 10 content surfaces and kept on the sticky header and the lightbox backdrop.

**Gallery and lightbox**
- Each tile's image is wrapped in a `<button>`, and the focus ring is drawn on the frame.
- The dots are plain buttons with aria-current, labelled by the translated tile caption, inside `role=group`. The tablist with no tabpanels is gone.
- The dots now have 24×24 hit areas.
- The lightbox is static `<dialog>` markup with a translated close label (new key `geohist.gallery.close`; the surface goes from 178 to 179 keys, and AGENTS.md is updated).
- A closed dialog is now `visibility:hidden`, so it is out of Tab order and the accessibility tree. The fade-out on close was dropped.

**Other**
- `transition: all` now names its properties.
- The header and hero icons use WebP variants: icon-64.webp is 1.4 KB and icon-264.webp is 12 KB, instead of the 59 KB PNG. icon.png is kept for the favicon and JSON-LD.

## Verification run

- `npm run validate` passes: html-validate, domain, Play links, 23 links, i18n-detect, and i18n-keycheck at 179×19.
- Detector: 0 hits, down from 13. Two hits are annotated as kept: the header glass and the 1px ring on the primary button.
- Screenshots at 375, 390, 360, 768, 1280, 1920, and 640@2x. There is no horizontal scroll at any width.
- Keyboard: Tab reaches the gallery button with a visible ring. Enter opens the dialog with focus on Close. Esc closes it and returns focus to the tile.
- The accessibility tree (a screen-reader proxy) shows:
  - landmarks: banner, nav, main, contentinfo
  - h1, then an h2 per section, then h3 for the feature groups
  - gallery buttons named by their alt text
  - no closed dialog in the tree
- In Spanish, the dot names follow the swap (e.g. "Menú principal"), and the close label reads "Cerrar vista previa".
- No console errors.

## Self-check

1. **Cover the logo.** The antique map texture, the serif face and the real game screenshots carry it. The reviewer still called the hero a generic formula, because it has no game imagery above the fold.
2. **Neighbor test.** A competitor would get the same centered hero. The one decision changed was making the features name the eight real modes instead of generic claims. A bigger change, such as a screenshot in the hero, is suggested below.
3. **Containers.** Down: four cards became zero, with rules only.
4. **Colors.** Gold is for headings, rules and the primary action. Teal is for the tagline and markers. No decorative glows remain.
5. **Dots.** The gallery dots show position, and the active one also differs in width (38 vs 24px), not only in color.
6. **Task.** The Play badge is in the same place, now above the fold at 375 and one Tab from the brand link.
7. **Detector.** 0 hits. The two kept items are annotated in css/base.css.
8. **Fresh look.**
   - The reviewer flagged the single-bullet groups leaving gaps; fixed with columns.
   - Also flagged and not changed:
     - stock taglines (owner copy)
     - the icon repeated in the header and hero
     - the cookie banner covering content (consent flow, which affects analytics)
     - the low-contrast Play badge (official Google artwork)
     - the captions overlapping the phone frames
   - The confirming look was mine, not a second fresh agent.
9. **Not checked.**
   - No real screen reader (NVDA or TalkBack); the accessibility tree is only a proxy.
   - No real devices.
   - Lighthouse was local only, not on the GitHub Pages host.
      - Translations are machine-quality and were not reviewed by native speakers.

## Waived (recorded in chart.md)

- Dark-only theme.
- The site is gold and teal while the in-app UI is violet; the site follows the app icon.
- The Play badge hover glow.
- Blur on the header and the lightbox backdrop.

## Suggestions (not applied)

- At 320×568 the badge is still under the open consent banner. Fixing that would mean a shorter banner text, which is the owner's call.
- Put one real gameplay screenshot or a map motif into the hero so it stops being the standard icon, title and button stack.
- Replace the stock taglines ("Pack your bags…", "How far back can you go?") with something only this game can say.
- Have a native speaker review the new feature strings, starting with ar, ur, hi and bn.
