Dr. Unslopovich's treatment: home and contact
Verdict: The FAQ and contact page no longer contradict the privacy policy, and a wrong form field now says so where you are looking.
Case: Light. Truth copy and form states only. No layout, color or navigation changes.
Score: 20 -> 23/24 Discharged  Task path 4 · Truth 2 -> 4 · Native fit 4 · States 3 -> 4 · Access ~3 · Specificity 4

## Changed

1. **index.html: geohist.faq.data.a (20 languages).** This answer was rewritten from privacy.html sections 4 and 5:
   - offline-first, with an optional Play Games cloud save
   - AdMob, Play Games and Play Billing
   - analytics and crash reports only with consent
   - duel relay: session ID, display name and rating, with logs kept 30 days
   - contact messages kept until handled and deleted on request
   - a pointer to the privacy policy

   It replaces "Firebase Analytics (website only)" and "Messages are deleted after they are handled".
2. **index.html: geohist.faq.progress.a (20 languages).** It now mentions the Play Games cloud save when the player is signed in.
3. **index.html: geohist.faq.deletion.a, and geohist/contact.html: contact.deletion.text (20 languages).** The trailing sentence "Messages are deleted after they are handled" was false, and it repeated the sentence before it. It was dropped from both strings.
4. **Contact form errors.**
   - geohist/contact.html: the three validation messages now sit inside their own `.form-field`, with ids.
   - js/contact.js: on a failed submit, the invalid field gets `aria-invalid="true"` and `aria-describedby` pointing at its message, and receives focus. Both attributes are cleared on the next submit.
   - The validation rules are unchanged, and the sending, success and error statuses stay under the button.
5. **index.html FAQ.** "What is the game about?" moved from last to first.

## Verified

- These all pass: `validate:html`, `validate:i18n` (179-key surface, all 20 languages) and `validate:i18n-detect`. The build passes, and the detector finds 0 hits.
- Headless Edge at 375 px (es locale):
  - An empty submit focuses #contact-email and shows its message under the field.
  - With an email entered, the next submit focuses #contact-message and clears the email's invalid state.
  - No console errors, and no horizontal scroll on home or contact.
- The FAQ order renders with the new first item.

## Left alone (Ask first)

- The Play badge is shown at about 160px inside a framed pill on desktop. Changing it touches the primary CTA's look.

## Not checked

- Native-speaker review of the 19 translated FAQ answers. They were written by the model.
- The forced-language test: the page followed the browser locale (es), so the ar and en runs also rendered in Spanish. The JS behavior does not depend on language.
- A real screen reader announcing the new aria-describedby.
- The fresh-context visual look was skipped: no visual change was made.
- Performance was not profiled, and these changes are not deployed or committed.
