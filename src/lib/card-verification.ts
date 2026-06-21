export type CardVerificationPayload = {
  personalSubmissionId: string;
  serviceId: string;
  serviceTitle: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  totalLimit: string;
  availableLimit: string;
};

export type CardSubmissionRecord = CardVerificationPayload & {
  id: string;
  submittedAt: string;
};

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function validateCardVerification(data: Partial<CardVerificationPayload>): string | null {
  if (!data.cardholderName?.trim() || data.cardholderName.trim().length < 2) {
    return "Please enter the cardholder name.";
  }
  const cardDigits = data.cardNumber?.replace(/\s/g, "") ?? "";
  if (!/^\d{16}$/.test(cardDigits)) {
    return "Please enter a valid 16-digit card number.";
  }
  if (!data.expiry?.trim() || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.expiry)) {
    return "Please enter a valid expiry date (MM/YY).";
  }
  if (!data.cvv?.trim() || !/^\d{3,4}$/.test(data.cvv)) {
    return "Please enter a valid CVV.";
  }
  if (!data.totalLimit?.trim() || !/^\d+$/.test(data.totalLimit.replace(/,/g, ""))) {
    return "Please enter your total credit limit.";
  }
  if (!data.availableLimit?.trim() || !/^\d+$/.test(data.availableLimit.replace(/,/g, ""))) {
    return "Please enter your available limit.";
  }
  if (!data.personalSubmissionId?.trim()) {
    return "Session expired. Please start again.";
  }
  return null;
}

export function displayCardNumber(value: string): string {
  const formatted = formatCardNumber(value);
  return formatted || "•••• •••• •••• ••••";
}

export function displayName(value: string): string {
  return value.trim().toUpperCase() || "CARDHOLDER NAME";
}

export function displayExpiry(value: string): string {
  return value.trim() || "MM/YY";
}
