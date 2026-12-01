Dr. Unslopovich's diagnosis
Verdict: The privacy policy was corrected this morning, but the home FAQ and the contact page still repeat the claims it took back.
Stack: Static HTML, CSS and vanilla JS on GitHub Pages (built to _site/ with esbuild minify). Web only, dark-only brand.
Reviewed: Home (/) and Contact (/geohist/contact.html), plus a spot check of /apps/ and /geohist/guide.html. Top tasks: understand the game and tap Get it on Google Play; send a message or a deletion request. Running build in headless Edge (puppeteer) at 375, 768, 1280, 1920 and a 200% zoom proxy, es locale.
Score: 20/24 Outpatient  Task path 4 · Truth 2 · Native fit 4 · States 3 · Access ~3 · Specificity 4
Performance: Not re-profiled this visit. The last Lighthouse run (same day, before the icon, minify and hub changes) had home mobile Perf 97 and LCP 2.6s.

Noticeable
- index.html:215 (geohist.faq.data.a, 20 languages) The FAQ says "Messages are deleted after they are handled". Privacy section 5 says messages are not deleted automatically, only on request. The same answer also says "Firebase Analytics (website only)", but the policy now discloses Analytics and Crashlytics in the app (consent-gated), the duel relay and Remote Config. -> Rewrite the answer to match the policy, or shorten it to one line plus a link to the policy.
- geohist/contact.html:92 (contact.deletion.text, 20 languages) This text makes the same false retention claim and says it twice ("the messages are deleted ... Messages are deleted after they are handled"). -> Say that messages are kept until handled and deleted on request, once.
- index.html:235 (geohist.faq.progress.a) The FAQ says "All game progress ... saved locally on your device". The features list on the same page and the privacy policy both mention Play Games cloud saves and Android backup. -> Mention the cloud save when the player is signed in.
- js/contact.js:121 An empty submit shows one message under the Send button ("Please enter a valid email address"). The field is not marked aria-invalid, focus stays on the button, and only the first error is reported. -> Put each error next to its field, set aria-invalid and aria-describedby, and move focus to the first invalid field.

Minor
- index.html:105 On desktop the Play badge is shown at about 160px inside a larger framed pill, so it reads as a small badge in a box. -> Show the badge at its native 194px, or drop the frame and keep the glow.
- index.html (FAQ) "What is the game about?" is the last of 9 questions. -> Move it first.
- Footer links are 20px tall on desktop. They pass WCAG 2.5.8 on spacing. Optional: add 2px of vertical padding to each.

Worth keeping
- At 375 the Play badge is the first action, above the description, and clear of the consent banner.
- The detector found 0 hits. No page scrolls horizontally at any width or at 200% zoom. No console errors.
- Every tab stop shows a gold focus ring. The gallery ring is drawn on the phone frame with :has(). The tab order follows the reading order.
- The contact fields have labels, the right type and autocomplete, and 16px text (no iOS zoom). The honeypot is out of the tab order.
- The real icon, the real screenshots and the named modes make the page specific to this game, not a template.

Not checked
- Performance and Lighthouse after today's icon, minify and hub commits.
- A real screen reader pass.
- Live GitHub Pages, and whether the last commits are deployed.
- The translations of the flagged FAQ and contact strings in the other 19 languages, which are assumed to match English.
