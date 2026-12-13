DROP POLICY IF EXISTS anyone_can_insert_landing_leads ON public.landing_leads;
CREATE POLICY anyone_can_insert_landing_leads ON public.landing_leads
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(name)) BETWEEN 1 AND 200
  AND (phone IS NULL OR length(phone) <= 40)
  AND (email IS NULL OR length(email) <= 255)
  AND (destination IS NULL OR length(destination) <= 200)
  AND (message IS NULL OR length(message) <= 5000)
  AND (number_of_travelers IS NULL OR number_of_travelers BETWEEN 1 AND 100)
  AND (source IS NULL OR source IN ('contact_page','quick_quote_whatsapp'))
  AND (status IS NULL OR status = 'new')
);