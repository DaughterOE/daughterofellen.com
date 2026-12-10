ALTER FUNCTION public.move_to_dlq(text, text, bigint, jsonb) SET search_path = '';
ALTER FUNCTION public.read_email_batch(text, integer, integer) SET search_path = '';
ALTER FUNCTION public.enqueue_email(text, jsonb) SET search_path = '';
ALTER FUNCTION public.delete_email(text, bigint) SET search_path = '';
DROP POLICY "Allow anonymous inserts" ON public.tende_community_signups;
DROP POLICY "Anyone can submit" ON public.contact_submissions;
GRANT ALL ON public.contact_submissions TO service_role;
GRANT ALL ON public.tende_community_signups TO service_role;