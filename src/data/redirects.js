// Old URLs and their new homes. Firebase Hosting answers these with a 301 (see firebase.json);
// the router repeats them for in-app navigation and the dev server.
export const legacyRedirects = [
  ["/services", "/solutions"],
  ["/projects", "/work"],
  ["/technologies", "/technology-lab"],
  ["/industries", "/who-we-help"],
  ["/book-meeting", "/book-business-systems-review"],
];
