import { useId, useState } from "react";

export function collectFormErrors(form: HTMLFormElement): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of Array.from(form.elements)) {
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) {
      if (field.id && !field.checkValidity()) errors[field.id] = field.validationMessage;
    }
  }
  return errors;
}

export function useFormFeedback() {
  const trapId = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const validate = (form: HTMLFormElement) => {
    const trap = form.querySelector<HTMLInputElement>('input[name="website"]');
    if (trap?.value) { setStatus("Your submission could not be sent. Please try again."); return false; }
    const next = collectFormErrors(form);
    setErrors(next);
    setStatus("");
    const first = Object.keys(next)[0];
    if (first) { document.getElementById(first)?.focus(); return false; }
    return true;
  };
  const field = (id: string) => ({ "aria-invalid": Boolean(errors[id]), "aria-describedby": errors[id] ? `${id}-error` : undefined });
  const error = (id: string) => errors[id] ? <p id={`${id}-error`} className="mt-2 text-base text-foreground" aria-live="polite">{errors[id]}</p> : null;
  const feedback = <><div hidden aria-hidden="true"><label htmlFor={`${trapId}-website`}>Leave this field empty</label><input id={`${trapId}-website`} name="website" tabIndex={-1} autoComplete="off" /></div><p role="status" aria-live="polite" className="mt-4 text-base text-foreground">{status}</p></>;
  return { validate, field, error, setStatus, feedback };
}