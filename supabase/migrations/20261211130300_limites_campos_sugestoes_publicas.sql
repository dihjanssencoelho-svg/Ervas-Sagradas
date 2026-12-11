DROP POLICY IF EXISTS catalog_suggestions_public_submit ON public.catalog_suggestions;
CREATE POLICY catalog_suggestions_public_submit
  ON public.catalog_suggestions FOR INSERT TO anon
  WITH CHECK (
    status = 'pending'
    AND char_length(btrim(herb_name)) BETWEEN 2 AND 120
    AND char_length(btrim(message)) BETWEEN 5 AND 1200
    AND char_length(COALESCE(suggested_name,'')) <= 120
    AND char_length(COALESCE(scientific_name,'')) <= 200
    AND char_length(COALESCE(image_author,'')) <= 160
    AND char_length(COALESCE(image_license,'')) <= 120
    AND (source_url IS NULL OR (source_url LIKE 'https://%' AND char_length(source_url) <= 1200))
    AND (image_url IS NULL OR (image_url LIKE 'https://%' AND char_length(image_url) <= 1200))
    AND (suggestion_type <> 'foto' OR (
      image_url LIKE 'https://%'
      AND source_url LIKE 'https://%'
      AND char_length(btrim(COALESCE(image_author,''))) BETWEEN 2 AND 160
      AND char_length(btrim(COALESCE(image_license,''))) BETWEEN 2 AND 120
    ))
  );