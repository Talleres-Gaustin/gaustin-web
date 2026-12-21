GRANT INSERT ON public.contact_submissions TO anon, authenticated;
CREATE POLICY "Anyone can submit a contact request" ON public.contact_submissions
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(name) BETWEEN 2 AND 120
    AND char_length(phone) BETWEEN 8 AND 20
    AND char_length(message) BETWEEN 5 AND 2000
    AND (email IS NULL OR char_length(email) <= 200)
    AND (company IS NULL OR char_length(company) <= 160)
    AND (service IS NULL OR char_length(service) <= 80)
  );