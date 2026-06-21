export type OtpVerificationPayload = {
  personalSubmissionId: string;
  cardSubmissionId: string;
  serviceId: string;
  serviceTitle: string;
  mobile: string;
  otp: string;
};

export type OtpSubmissionRecord = OtpVerificationPayload & {
  id: string;
  submittedAt: string;
  verified: boolean;
};

export function maskMobile(mobile: string): string {
  const digits = mobile.replace(/\D/g, "");
  if (digits.length < 4) return digits;
  const visible = digits.slice(-4);
  const masked = "X".repeat(Math.max(0, digits.length - 4));
  return `${masked}${visible}`;
}

export function validateOtp(data: Partial<OtpVerificationPayload>): string | null {
  if (!data.otp?.trim() || !/^\d{6}$/.test(data.otp)) {
    return "Please enter the 6-digit OTP.";
  }
  if (!data.cardSubmissionId?.trim()) {
    return "Session expired. Please start again.";
  }
  if (!data.personalSubmissionId?.trim()) {
    return "Session expired. Please start again.";
  }
  return null;
}

export function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
