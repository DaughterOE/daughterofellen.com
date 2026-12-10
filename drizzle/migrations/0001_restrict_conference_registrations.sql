DROP POLICY IF EXISTS "Authenticated users can read registrations" ON public.conference_registrations;
DROP POLICY IF EXISTS "Anyone can register for conference" ON public.conference_registrations;
CREATE POLICY "Admins read registrations" ON public.conference_registrations FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));