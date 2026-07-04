// Shared validation used by both the client form and the API route
// (never trust client-side validation alone).

export interface LeadFormData {
  name: string;
  phone: string;
  city: string;
  projectType: string;
  budgetRange?: string;
}

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function normalizePhone(rawPhone: string): string {
  const digits = rawPhone.replace(/[\s-]/g, "").replace(/^\+/, "");
  // Only strip a "91" country code prefix when it's actually prefixed onto a
  // 10-digit number (12 digits total) — a bare 10-digit number that happens
  // to start with 91 (e.g. 9123456780) must be left untouched.
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export function isValidIndianPhone(rawPhone: string): boolean {
  return INDIAN_MOBILE_REGEX.test(normalizePhone(rawPhone));
}

export function validateLeadForm(data: LeadFormData): Partial<Record<keyof LeadFormData, string>> {
  const errors: Partial<Record<keyof LeadFormData, string>> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!data.phone || !isValidIndianPhone(data.phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!data.city || data.city.trim().length < 2) {
    errors.city = "Please enter your city or project location.";
  }

  if (!data.projectType) {
    errors.projectType = "Please select a project type.";
  }

  return errors;
}
