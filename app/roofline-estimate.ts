import { supplyOptions } from "./supply-options";

export function rooflineEstimate(feet: unknown, supplies: unknown) {
  if (typeof feet !== "string" || !/^\d{1,4}$/.test(feet)) return null;
  const length = Number(feet);
  if (length < 1 || length > 1000) return null;
  const customerLights = supplies === supplyOptions[0];
  if (!customerLights && supplies !== supplyOptions[1]) return null;
  const rate = customerLights ? 4.5 : 6.5;
  const minimum = customerLights ? 299 : 399;
  const price = Math.max(minimum, length * rate);
  const amount = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(price);
  return { amount, detail: `One-story roofline, ${length} ft at $${rate.toFixed(2)}/ft ($${minimum} minimum). Installation and takedown included. Estimated total: ${amount} before applicable tax, subject to site review.` };
}
