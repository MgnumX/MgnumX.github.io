// Money is in cents, time in hundredths of an hour, rates in basis points.
// The limits keep intermediate products below Number.MAX_SAFE_INTEGER.
export const limits = {
  price: 99_999_999, vendor: 99_999_999, hours: 999_999,
  hourly: 999_999, extra: 99_999_999, target: 9_999,
};
export type Field = keyof typeof limits;
export const fields = Object.keys(limits) as Field[];
export type Scenario = Record<Field, string>;

function hundredths(input: string) {
  const value = input.trim().replace(",", ".");
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(value)) return NaN;
  const [whole, fraction = ""] = value.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export function calculate(raw: Scenario) {
  const numbers = {} as Record<Field, number>;
  const invalid: Field[] = [];
  for (const key of fields) {
    const value = hundredths(raw[key]);
    if (!Number.isSafeInteger(value) || value > limits[key] || (key === "price" && !value)) {
      invalid.push(key);
    }
    numbers[key] = value;
  }
  if (invalid.length) return { ok: false, invalid } as const;

  const { price, vendor, hours, hourly, extra, target } = numbers;
  const timeCost = Math.round(hours * hourly / 100);
  const cost = vendor + extra + timeCost;
  if (!cost) return { ok: false, invalid } as const;

  const contribution = price - cost;
  const minimum = Math.ceil(cost * 10_000 / (10_000 - target));
  return {
    ok: true, ...numbers, timeCost, cost, contribution, minimum,
    gap: price - minimum,
    margin: contribution / price,
    markup: contribution / cost,
  } as const;
}

export type Result = Extract<ReturnType<typeof calculate>, { ok: true }>;

export function formatters(locale: "es" | "en") {
  const local = locale === "es" ? "es-ES" : "en-US";
  const amount = new Intl.NumberFormat(local, { maximumFractionDigits: 2 });
  const decimal = new Intl.NumberFormat(local, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const percent = new Intl.NumberFormat(local, { style: "percent", maximumFractionDigits: 2 });
  return {
    money: (cents: number) => (cents < 0 ? "−" : "") + "US$" +
      (cents % 100 ? decimal : amount).format(Math.abs(cents) / 100),
    percent: (ratio: number) => percent.format(ratio).replace("-", "−"),
  };
}

export function summary(result: Result, locale: "en" | "es") {
  const en = locale === "en";
  const { money, percent } = formatters(locale);
  const { contribution, margin, markup, cost, gap, minimum, target, price, timeCost } = result;
  const difference = money(Math.abs(gap));
  const status = gap === 0 ? (en ? "Exactly on target." : "Justo en el objetivo.")
    : gap > 0 ? (en ? `Your price is ${difference} above the minimum.` : `Tu precio supera el mínimo en ${difference}.`)
    : (en ? `Raise your price by ${difference} to reach your target.` : `Sube el precio ${difference} para alcanzar tu objetivo.`);
  return {
    margin: percent(margin),
    balance: contribution < 0 ? (en ? "Project loss" : "Pérdida del proyecto")
      : contribution === 0 ? (en ? "Break-even" : "Punto de equilibrio")
      : (en ? "Contribution" : "Contribución"),
    contribution: money(contribution),
    cost: money(cost),
    timeCost: money(timeCost),
    markup: percent(markup),
    goal: en ? `Minimum price for ${percent(target / 10000)}` : `Precio mínimo para el ${percent(target / 10000)}`,
    minimum: money(minimum),
    status,
    share: Math.max(0, contribution / price) * 100 + "%",
  };
}
