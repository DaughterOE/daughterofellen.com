import { describe, expect, it } from "vitest";
import { collectFormErrors } from "@/hooks/useFormFeedback";

function formWithInput(type: string, value: string) {
  const form = document.createElement("form");
  const input = document.createElement("input");
  input.id = "email";
  input.type = type;
  input.required = true;
  input.value = value;
  form.append(input);
  return form;
}

describe("accessible native form validation", () => {
  it("identifies an empty required field by its field ID", () => {
    expect(Object.keys(collectFormErrors(formWithInput("email", "")))).toEqual(["email"]);
  });
  it("identifies an invalid email before submission", () => {
    expect(Object.keys(collectFormErrors(formWithInput("email", "not-an-email")))).toEqual(["email"]);
  });
  it("accepts a valid required email without changing its value", () => {
    const form = formWithInput("email", "reader@example.org");
    expect(collectFormErrors(form)).toEqual({});
    expect(form.querySelector("input")?.value).toBe("reader@example.org");
  });
});