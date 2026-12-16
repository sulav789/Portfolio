import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "@/app/api/contact/route";

function makeRequest(body: Record<string, unknown>, ip = "198.51.100.10") {
  return new NextRequest("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("silently accepts honeypot submissions without sending email", async () => {
    const res = await POST(
      makeRequest({
        name: "Bot",
        email: "bot@example.com",
        subject: "Spam",
        message: "Buy cheap things now please.",
        company: "Acme Spam LLC",
        formStartedAt: Date.now() - 10000,
      }),
    );
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
  });

  it("rejects instant bot submissions below minimum timing threshold", async () => {
    const res = await POST(
      makeRequest({
        name: "Fast Bot",
        email: "fast@example.com",
        subject: "Hello",
        message: "This was submitted instantaneously.",
        company: "",
        formStartedAt: Date.now() - 100,
      }, "198.51.100.11"),
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.ok).toBe(false);
  });

  it("returns 400 with fieldErrors when required fields are invalid", async () => {
    const res = await POST(
      makeRequest({
        name: "S",
        email: "not-an-email",
        subject: "Hi",
        message: "Short",
        company: "",
        formStartedAt: Date.now() - 5000,
      }, "198.51.100.12"),
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.fieldErrors).toHaveProperty("name");
    expect(data.fieldErrors).toHaveProperty("email");
    expect(data.fieldErrors).toHaveProperty("subject");
    expect(data.fieldErrors).toHaveProperty("message");
  });

  it("returns honest 503 error when RESEND_API_KEY is not configured", async () => {
    const res = await POST(
      makeRequest({
        name: "Sulav Visitor",
        email: "visitor@example.com",
        subject: "Project Inquiry",
        message: "I would like to collaborate on a web project with you.",
        company: "",
        formStartedAt: Date.now() - 5000,
      }, "198.51.100.13"),
    );
    expect(res.status).toBe(503);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.code).toBe("EMAIL_NOT_CONFIGURED");
  });
});
