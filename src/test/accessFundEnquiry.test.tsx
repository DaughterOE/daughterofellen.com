import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import AccessFundEnquiryForm from "@/components/AccessFundEnquiryForm";
import { submitForm } from "@/lib/submitForm";

vi.mock("@/lib/submitForm", () => ({ submitForm: vi.fn() }));
beforeEach(() => vi.mocked(submitForm).mockReset());
afterEach(cleanup);

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Name (required)"), { target: { value: "Enquiry Test" } });
  fireEvent.change(screen.getByLabelText("Email (required)"), { target: { value: "enquiry@example.org" } });
  fireEvent.change(screen.getByLabelText("Message (required)"), { target: { value: "Please share the current funding cycle details." } });
}

describe("Access Fund enquiries", () => {
  it("stores name, email and message through the existing submission flow without requiring a phone", async () => {
    vi.mocked(submitForm).mockResolvedValue({ ok: true });
    render(<AccessFundEnquiryForm />);
    fillValidForm();
    fireEvent.submit(screen.getByRole("form"));
    await waitFor(() => expect(submitForm).toHaveBeenCalledWith({
      formSource: "access-fund-enquiry", subject: "Access Fund Enquiry", fullName: "Enquiry Test",
      email: "enquiry@example.org", phone: null, message: "Please share the current funding cycle details.",
    }));
  });

  it("includes the optional phone when supplied", async () => {
    vi.mocked(submitForm).mockResolvedValue({ ok: true });
    render(<AccessFundEnquiryForm />);
    fillValidForm();
    fireEvent.change(screen.getByLabelText("Phone (optional)"), { target: { value: "+2348000000000" } });
    fireEvent.submit(screen.getByRole("form"));
    await waitFor(() => expect(submitForm).toHaveBeenCalledWith(expect.objectContaining({ phone: "+2348000000000" })));
  });

  for (const label of ["Name (required)", "Email (required)", "Message (required)"]) {
    it(`does not submit without ${label}`, () => {
      render(<AccessFundEnquiryForm />);
      fillValidForm();
      fireEvent.change(screen.getByLabelText(label), { target: { value: "" } });
      fireEvent.submit(screen.getByRole("form"));
      expect(submitForm).not.toHaveBeenCalled();
      expect(screen.getByLabelText(label)).toHaveFocus();
    });
  }

  it("rejects an invalid email", () => {
    render(<AccessFundEnquiryForm />);
    fillValidForm();
    fireEvent.change(screen.getByLabelText("Email (required)"), { target: { value: "invalid-email" } });
    fireEvent.submit(screen.getByRole("form"));
    expect(submitForm).not.toHaveBeenCalled();
  });

  it("retains enquiry input when saving fails so the user can retry", async () => {
    vi.mocked(submitForm).mockResolvedValue({ ok: false, error: "Unavailable" });
    render(<AccessFundEnquiryForm />);
    fillValidForm();
    fireEvent.submit(screen.getByRole("form"));
    await waitFor(() => expect(screen.getByRole("button")).not.toBeDisabled());
    expect(screen.getByLabelText("Message (required)")).toHaveValue("Please share the current funding cycle details.");
    expect(screen.getByLabelText("Name (required)")).toHaveValue("Enquiry Test");
  });
});