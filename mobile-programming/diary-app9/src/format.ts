const BULAN = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

// "2026-11-22" -> "22 Nov 2026"
export function formatDate(value?: string) {
  if (!value) return "-";
  const [y, m, d] = value.slice(0, 10).split("-");
  const month = BULAN[Number(m) - 1];
  if (!y || !month || !d) return value;
  return `${Number(d)} ${month} ${y}`;
}

// "2026-11-29 12:40:29" -> "29 Nov 2026, 12:40"
export function formatDateTime(value?: string) {
  if (!value) return "-";
  const time = value.length > 10 ? value.slice(11, 16) : "";
  return time ? `${formatDate(value)}, ${time}` : formatDate(value);
}
