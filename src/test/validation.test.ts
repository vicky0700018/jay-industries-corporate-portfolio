import { describe, expect, it } from "vitest";

import { checkAdminCredentials, validateEnquiry } from "@/lib/validation";

const valid = {
  name: "Asha Patil",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  company: "",
  service: "Preventive Maintenance",
  message: "We need a maintenance visit for our press line.",
};

describe("admin demo login", () => {
  it("accepts only the demo credentials", () => {
    expect(checkAdminCredentials("admin@jayindustries.com", "Jay@12345")).toBe(true);
    expect(checkAdminCredentials("admin@jayindustries.com", "jay@12345")).toBe(false);
    expect(checkAdminCredentials("someone@jayindustries.com", "Jay@12345")).toBe(false);
  });
});

describe("contact form validation", () => {
  it("passes a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });
  it("rejects bad email, short phone and missing service or message", () => {
    const e = validateEnquiry({ ...valid, email: "asha@", phone: "12345", service: "", message: "Hi" });
    expect(Object.keys(e).sort()).toEqual(["email", "message", "phone", "service"]);
  });
  it("requires a name", () => {
    expect(validateEnquiry({ ...valid, name: " " }).name).toBeDefined();
  });
});
