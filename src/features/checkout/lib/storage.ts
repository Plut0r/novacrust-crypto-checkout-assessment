export const CHECKOUT_STORAGE_KEY = "crypto-checkout";
export const BANK_DETAILS_STORAGE_KEY = "checkout-bank-details";
export const RECIPIENT_DETAILS_STORAGE_KEY = "checkout-recipient-details";

export function saveDetailsToStorage<T>(data: T, key: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function getDetailsFromStorage<T>(key: string) {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(key);
  return data ? (JSON.parse(data) as T) : null;
}

export function clearDetailsStorage() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CHECKOUT_STORAGE_KEY);
  localStorage.removeItem(BANK_DETAILS_STORAGE_KEY);
  localStorage.removeItem(RECIPIENT_DETAILS_STORAGE_KEY);
}
