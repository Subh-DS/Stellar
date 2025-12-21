export function formatXLM(xlm) {
  const n = typeof xlm === "number" ? xlm : Number(xlm);
  if (Number.isNaN(n)) return "—";
  return `${n.toLocaleString(undefined, { maximumFractionDigits: 2 })} XLM`;
}

export function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
  } catch {
    return "—";
  }
}

export function isPastDue(iso) {
  try {
    return new Date(iso).getTime() < Date.now();
  } catch {
    return false;
  }
}

export function shortAddress(addr) {
  if (!addr) return "";
  if (addr.length <= 12) return addr;
  return `${addr.slice(0, 5)}…${addr.slice(-5)}`;
}
