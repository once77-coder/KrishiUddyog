/** Normalize common Indian mobile input formats to a 10-digit string. */
export function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

export function isValidIndianPhone(input: string): boolean {
  return INDIAN_PHONE_REGEX.test(normalizeIndianPhone(input));
}
