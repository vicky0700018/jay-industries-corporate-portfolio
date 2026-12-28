export const ADMIN_EMAIL = "admin@jayindustries.com";
export const ADMIN_PASSWORD = "Jay@12345";

export function checkAdminCredentials(email: string, password: string): boolean {
  return email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(v: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15 || !/^[+\d\s()-]+$/.test(v.phone.trim()))
    e.phone = "Please enter a valid phone number (10–15 digits).";
  if (v.company.trim().length > 120) e.company = "Company name is too long.";
  if (!v.service.trim()) e.service = "Please select the service you need.";
  if (v.message.trim().length < 10) e.message = "Please describe your requirement (at least 10 characters).";
  else if (v.message.length > 2000) e.message = "Message is too long (max 2000 characters).";
  return e;
}
