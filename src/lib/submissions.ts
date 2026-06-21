export type PersonalInfoPayload = {
  serviceId: string;
  serviceTitle: string;
  fullName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  city: string;
};

export type SubmissionRecord = PersonalInfoPayload & {
  id: string;
  submittedAt: string;
};

export function validatePersonalInfo(data: Partial<PersonalInfoPayload>): string | null {
  if (!data.fullName?.trim() || data.fullName.trim().length < 2) {
    return "Please enter your full name.";
  }
  if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return "Please enter a valid email address.";
  }
  if (!data.mobile?.trim() || !/^[6-9]\d{9}$/.test(data.mobile.replace(/\s/g, ""))) {
    return "Please enter a valid 10-digit mobile number.";
  }
  if (!data.dateOfBirth?.trim()) {
    return "Please enter your date of birth.";
  }
  if (!data.city?.trim() || data.city.trim().length < 2) {
    return "Please enter your city.";
  }
  if (!data.serviceId?.trim()) {
    return "Service is required.";
  }
  return null;
}
