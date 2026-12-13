// Old URLs and their new homes. Firebase Hosting answers these with a 301 (see firebase.json);
// the router repeats them for in-app navigation and the dev server.
// (/services and /industries were redirects until Dec 2026; they are now real pages.)
export const legacyRedirects = [
  ["/projects", "/work"],
  ["/technologies", "/technology-lab"],
  ["/book-meeting", "/book-consultation"],
];
