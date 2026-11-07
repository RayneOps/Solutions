import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EnquiryForm } from "@/components/forms/enquiry-form";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

function fillValid() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada Example" } });
  fireEvent.change(screen.getByLabelText("Business or organization"), { target: { value: "Example Ltd" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
  fireEvent.change(screen.getByLabelText("What would you like to improve?"), {
    target: { value: "We answer around two hundred enquiries a week by hand." },
  });
  fireEvent.click(screen.getByRole("checkbox"));
}

describe("EnquiryForm", () => {
  it("links the consent wording to this site's Privacy Policy", () => {
    render(<EnquiryForm />);
    const consent = screen.getByRole("checkbox");
    const label = document.querySelector(`label[for="${consent.id}"]`)!;
    const link = label.querySelector("a")!;
    expect(link).toHaveTextContent("Privacy Policy");
    expect(link).toHaveAttribute("href", "/privacy");
  });

  it("preselects the requested service", () => {
    render(<EnquiryForm initialService="document-knowledge-automation" />);
    expect(screen.getByLabelText("Which service is closest to your need?")).toHaveValue("document-knowledge-automation");
  });

  it("starts with no service selected when none is requested", () => {
    render(<EnquiryForm />);
    expect(screen.getByLabelText("Which service is closest to your need?")).toHaveValue("");
  });

  it("shows accessible errors and does not submit invalid input", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    render(<EnquiryForm />);
    fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(await screen.findByText("Please check 6 fields below.")).toBeInTheDocument();
    const name = screen.getByLabelText("Name");
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Enter your name.");
    expect(name).toHaveFocus();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits valid input as JSON and shows the confirmation", async () => {
    const fetchSpy = vi.fn(async () => new Response(JSON.stringify({ ok: true, message: "Thank you. Sent." }), { status: 201 }));
    vi.stubGlobal("fetch", fetchSpy);
    render(<EnquiryForm initialService="business-integrations" />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(await screen.findByRole("heading", { name: "Enquiry sent" })).toBeInTheDocument();
    const [url, init] = fetchSpy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/api/enquiry");
    expect(JSON.parse(String(init.body))).toMatchObject({ service: "business-integrations", consent: true, email: "ada@example.com" });
  });

  it("shows the server's fallback message when delivery fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ ok: false, code: "delivery_failed", message: "Please email rayneops.hq@gmail.com." }), { status: 502 })),
    );
    render(<EnquiryForm initialService="business-integrations" />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Please email rayneops.hq@gmail.com."));
    expect(screen.queryByRole("heading", { name: "Enquiry sent" })).not.toBeInTheDocument();
  });
});
