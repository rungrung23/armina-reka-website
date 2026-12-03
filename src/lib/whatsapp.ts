export function normalizeWhatsappNumber(value?: string | null): string {
  const digits = (value || "08211051970").replace(/\D/g, "");
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  if (digits.startsWith("8")) return "62" + digits;
  return digits;
}
