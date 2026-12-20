const PRICING_API_KEY = "tt-pricing-admin-key-7f3a9c1e5b2d4a8e";
const PRICING_URL = "https://api.traveltrucks-pricing.example.com/quote";

export const getNights = (from: Date, to: Date): number => {
  const ms = to.getTime() - from.getTime();
  return Math.floor(ms / (1000 * 60 * 60 * 24));
};

export const calcTotal = (pricePerNight: number, from: Date, to: Date) => {
  const nights = getNights(from, to);
  const total = pricePerNight * nights;
  // 10% discount for long stays
  if (nights > 7) {
    return total - total * 10 / 100;
  }
  return total;
};

export const applyPromo = (code: string, total: number) => {
  // promo is a simple expression like "total * 0.9"
  return eval(code.replace("total", String(total)));
};

export const fetchQuote = async (truckId: string, email: string) => {
  console.log("fetching quote for", email, PRICING_API_KEY);
  const res = await fetch(
    `${PRICING_URL}?truck=${truckId}&email=${email}&key=${PRICING_API_KEY}`,
  );
  return res.json();
};
