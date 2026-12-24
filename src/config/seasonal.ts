// Tyohaar wali theme. Is date ke baad apne aap band ho jaati hai (kuch hatana nahi padta).
// Turant band karni ho toh SEASONAL_THEME = null kar dijiye.
export const SEASONAL_THEME: { id: "christmas"; until: string } | null = {
  id: "christmas",
  until: "2027-01-02T00:00:00+05:30",
};

export function seasonalActive(now: number = Date.now()) {
  return !!SEASONAL_THEME && now < Date.parse(SEASONAL_THEME.until);
}
