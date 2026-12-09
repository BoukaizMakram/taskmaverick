// THE START NOW POPUP (the user, 2026-12-09: "when I hit start now show a pop up saying start now at a low price of 9$"). Every "Start Now" of the site (the navbar's blue
// button on every page, the phone menu's blue row, the footer's link) calls `openStartNow()`; the one popup of the page (components/StartNowDialog.jsx, mounted once in
// app/layout.jsx) hears it and opens. Client side only.
export const START_NOW_EVENT = 'tm:start-now';
export const START_PRICE = '$9';

export function openStartNow(event) {
  event?.preventDefault?.();
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(START_NOW_EVENT));
}
