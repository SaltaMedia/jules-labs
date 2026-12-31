// The only file you need to edit to change where the pages send people or what they load.
window.LANDER = {
  nextStep: "https://h.bestquotes.com/step/2", // existing BestQuotes form, reads ?zipcode=
  liveHosts: /(^|\.)bestquotes\.com$/,         // real form and tags only here; any other host is a demo
  gtmId: "GTM-5K2KKW5L",                       // read from the live h.bestquotes.com page
  oneTrustId: "01a182df-db8f-7002-90e8-6850e0524b57"
};
