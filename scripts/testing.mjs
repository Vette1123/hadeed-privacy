// Google Play is in closed testing (since Nov 2026; iPhone is live), so the Play listing answers
// "not found" to a stranger. A tagged Play badge still sent them there: 35 taps in 30 days, all from
// Android, 5 emails (24 Dec 2026). So Android gets a button that opens the join email, written, in
// place of the badge. It borrows no Google artwork. The footer partials carry the same markup by
// hand (scripts/testing.test.mjs compares them). When the Play listing goes public (`pnpm check:apps`
// in portfolio-v1 says so), put the badges back and delete this file, its imports, the
// .join/.testing CSS, scripts/testing.test.mjs, and add the listing to STORES in social.mjs.
const T = {
  en: {
    small: 'Android closed test',
    big: 'Join the test',
    body: 'Please add me to the Hadeed test on Android. My Google Play account is the address this email comes from.',
    note: 'Hadeed for Android is in closed testing. The button writes the email for you: send it from the address you use on Google Play, to',
  },
  ar: {
    small: 'أندرويد، اختبار مغلق',
    big: 'انضم للاختبار',
    body: 'أرجو إضافتي إلى اختبار حديد على أندرويد. حسابي على Google Play هو البريد الذي أرسل منه هذه الرسالة.',
    note: 'حديد على أندرويد في مرحلة الاختبار المغلق. الزر يكتب لك الرسالة: أرسلها من البريد الذي تستخدمه في Google Play إلى',
  },
};
const ICON =
  '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7.5 8 6 8-6" /></svg>';

// The subject is one string in both languages, so one inbox filter catches every request.
export const joinHref = (lang) =>
  `mailto:hello@mohamedgado.com?subject=Hadeed%20Android%20closed%20testing&amp;body=${encodeURIComponent(T[lang].body)}`;
export const joinButton = (lang, attrs = '') =>
  `<a class="play join" href="${joinHref(lang)}"${attrs}>${ICON}<span><small>${T[lang].small}</small>${T[lang].big}</span></a>`;
export const testingNote = (lang) =>
  `<p class="testing">${T[lang].note} <a href="${joinHref(lang)}" dir="ltr">hello@mohamedgado.com</a>.</p>`;
