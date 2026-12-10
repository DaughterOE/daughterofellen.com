import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync("drizzle/migrations/0002_secure_selected_email_helpers_and_form_inserts.sql", "utf8");

describe("selected security protections", () => {
  it.each([
    "move_to_dlq(text, text, bigint, jsonb)",
    "read_email_batch(text, integer, integer)",
    "enqueue_email(text, jsonb)",
    "delete_email(text, bigint)",
  ])("pins the lookup path for %s", signature => {
    expect(migration).toContain(`ALTER FUNCTION public.${signature} SET search_path = '';`);
  });

  it("removes unrestricted community writes while preserving server writes", () => {
    expect(migration).toContain('DROP POLICY "Allow anonymous inserts" ON public.tende_community_signups;');
    expect(migration).toContain("GRANT ALL ON public.tende_community_signups TO service_role;");
  });

  it("removes unrestricted contact writes while preserving server writes", () => {
    expect(migration).toContain('DROP POLICY "Anyone can submit" ON public.contact_submissions;');
    expect(migration).toContain("GRANT ALL ON public.contact_submissions TO service_role;");
  });
});