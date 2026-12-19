const CURRENCY = import.meta.env?.VITE_CURRENCY ?? "Rs ";
export const money = (n) =>
  `${CURRENCY}${Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
export const pick = (o, ...keys) => keys.map((k) => o?.[k]).find((v) => v != null);
