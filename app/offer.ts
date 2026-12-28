// Remembers in this browser when the free-trial popup may show again.
const KEY = "77s_offer";
const DAY = 86_400_000;

type Memory = { shown: number; until: number };

function read(): Memory {
  try {
    const m = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<Memory> | null;
    return { shown: Number(m?.shown) || 0, until: Number(m?.until) || 0 };
  } catch {
    return { shown: 0, until: 0 };
  }
}

function write(m: Memory) {
  try {
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* private mode: the popup still shows at most once per page */
  }
}

export const offerAllowed = () => Date.now() >= read().until;

// No popup for this many days (the visitor became a lead, or is already talking to us).
export function silenceOffer(days: number) {
  const m = read();
  write({ ...m, until: Math.max(m.until, Date.now() + days * DAY) });
}

// Counted when it opens: again after a week, and from the second time on after a month.
export function rememberOfferShown() {
  const { shown } = read();
  write({ shown: shown + 1, until: Date.now() + (shown === 0 ? 7 : 30) * DAY });
}
