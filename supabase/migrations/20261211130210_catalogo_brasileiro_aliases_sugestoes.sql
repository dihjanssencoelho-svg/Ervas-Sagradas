-- Quarta etapa: identidade taxonômica, coleção brasileira e sugestões moderadas
ALTER TABLE ervas_catalogo.ervas
  ADD COLUMN IF NOT EXISTS aliases text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS canonical_id bigint REFERENCES ervas_catalogo.ervas(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS is_brazil_native boolean NOT NULL DEFAULT false;

SELECT setval(
  'ervas_catalogo.ervas_id_seq'::regclass,
  COALESCE((SELECT max(id) FROM ervas_catalogo.ervas), 0) + 1,
  false
);

CREATE OR REPLACE VIEW public.ervas_fichas
WITH (security_invoker = true) AS
SELECT id, name, sci, emoji, temp, elem, cat, "desc", spiritual,
       bath_uses, tea_uses, can_fumigate, fumig, orixas, colors, compat,
       incompat, preparo, img_url, recommended, contraindications,
       medical_sources, is_custom, created_at, aliases, canonical_id,
       is_brazil_native
FROM ervas_catalogo.ervas;

CREATE TABLE IF NOT EXISTS public.catalog_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  suggestion_type text NOT NULL CHECK (suggestion_type IN ('correcao','foto','novo_termo')),
  herb_name text NOT NULL CHECK (char_length(btrim(herb_name)) BETWEEN 2 AND 120),
  suggested_name text,
  scientific_name text,
  source_url text,
  image_url text,
  image_author text,
  image_license text,
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 5 AND 1200),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','applied','rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by uuid REFERENCES auth.users(id)
);

CREATE INDEX IF NOT EXISTS catalog_suggestions_status_created_idx
  ON public.catalog_suggestions(status, created_at);

ALTER TABLE public.catalog_suggestions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.catalog_suggestions FROM anon, authenticated;
GRANT INSERT ON public.catalog_suggestions TO anon;
GRANT SELECT, UPDATE ON public.catalog_suggestions TO authenticated;

DROP POLICY IF EXISTS catalog_suggestions_public_submit ON public.catalog_suggestions;
CREATE POLICY catalog_suggestions_public_submit
  ON public.catalog_suggestions FOR INSERT TO anon
  WITH CHECK (
    status = 'pending'
    AND char_length(btrim(herb_name)) BETWEEN 2 AND 120
    AND char_length(btrim(message)) BETWEEN 5 AND 1200
    AND (source_url IS NULL OR (source_url LIKE 'https://%' AND char_length(source_url) <= 1200))
    AND (image_url IS NULL OR (image_url LIKE 'https://%' AND char_length(image_url) <= 1200))
    AND (suggestion_type <> 'foto' OR (
      image_url LIKE 'https://%'
      AND source_url LIKE 'https://%'
      AND char_length(btrim(COALESCE(image_author,''))) BETWEEN 2 AND 160
      AND char_length(btrim(COALESCE(image_license,''))) BETWEEN 2 AND 120
    ))
  );

DROP POLICY IF EXISTS catalog_suggestions_admin_read ON public.catalog_suggestions;
CREATE POLICY catalog_suggestions_admin_read
  ON public.catalog_suggestions FOR SELECT TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'ervas_admin') = 'true');

DROP POLICY IF EXISTS catalog_suggestions_admin_update ON public.catalog_suggestions;
CREATE POLICY catalog_suggestions_admin_update
  ON public.catalog_suggestions FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'ervas_admin') = 'true')
  WITH CHECK (
    (auth.jwt() -> 'app_metadata' ->> 'ervas_admin') = 'true'
    AND status IN ('pending','applied','rejected')
  );

-- Reclassificações taxonômicas confirmadas em Kew POWO; não são validação de uso medicinal ou cultural.
UPDATE ervas_catalogo.ervas AS e
SET medical_sources = v.source_text,
    sci = COALESCE(v.corrected_sci, e.sci)
FROM (VALUES
  (2, 'Petiveria alliacea', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/323288-2. A fonte confirma taxonomia/distribuição; não valida alegações medicinais ou culturais.'),
  (3, 'Dracaena trifasciata (Prain) Mabb.', 'Nome aceito e sinônimo Sansevieria trifasciata — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/77164235-1. A fonte confirma taxonomia; não valida alegações de uso.'),
  (4, 'Schinus terebinthifolia', 'Identificação taxonômica e distribuição — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:71069-1. A fonte não valida alegações medicinais ou culturais.'),
  (6, 'Scoparia dulcis', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/230902-2. A fonte não valida alegações medicinais ou culturais.'),
  (7, 'Artemisia absinthium', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/300106-2. A fonte não valida alegações medicinais ou culturais.'),
  (8, 'Ricinus communis', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/355498-1. A fonte não valida alegações medicinais ou culturais.'),
  (9, 'Jatropha gossypiifolia', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/323930-2. A fonte não valida alegações medicinais ou culturais.'),
  (14, 'Jasminum officinale', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/609672-1. A fonte não valida alegações medicinais ou culturais.'),
  (15, 'Alpinia zerumbet', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:872083-1. A fonte não valida alegações medicinais ou culturais.'),
  (21, 'Melissa officinalis', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/450084-1. A fonte não valida alegações medicinais ou culturais.'),
  (22, 'Lavandula angustifolia Mill.', 'Lavandula spica L. é tratada como sinônimo de Lavandula angustifolia subsp. angustifolia por Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:60475548-2. Taxonomia não valida alegações de uso.'),
  (23, 'Passiflora edulis', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/321964-2. A fonte não valida alegações medicinais ou culturais.'),
  (24, 'Cymbopogon citratus', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/396896-1. A fonte não valida alegações medicinais ou culturais.'),
  (25, 'Cymbopogon nardus', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:396972-1. Esta espécie é distinta de Cymbopogon citratus; nomes populares podem variar.'),
  (26, 'Verbena officinalis', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/330554-2. A fonte não valida alegações medicinais ou culturais.'),
  (27, 'Foeniculum vulgare', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:842680-1. A fonte não valida alegações medicinais ou culturais.'),
  (28, 'Brunfelsia uniflora (Pohl) D.Don', 'Identificação taxonômica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/814696-1. A fonte não valida alegações medicinais ou culturais.'),
  (29, 'Erythrina verna Vell.', 'Identificação taxonômica e distribuição — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:494618-1. A fonte não valida alegações medicinais ou culturais.'),
  (37, 'Baccharis trimera (Less.) DC.', 'Identificação taxonômica e distribuição — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:183819-1. A fonte não valida alegações medicinais ou culturais.'),
  (58, 'Mikania glomerata Spreng.', 'Identificação taxonômica e distribuição — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/160918-2. A fonte não valida alegações medicinais ou culturais.')
) AS v(id, corrected_sci, source_text)
WHERE e.id = v.id;

UPDATE ervas_catalogo.ervas
SET aliases = ARRAY['Alfazema']::text[]
WHERE id = 20;
UPDATE ervas_catalogo.ervas SET canonical_id = 20 WHERE id = 22;

UPDATE ervas_catalogo.ervas
SET aliases = ARRAY['Cravo-da-índia']::text[]
WHERE id = 32;
UPDATE ervas_catalogo.ervas SET canonical_id = 32 WHERE id = 144;

UPDATE ervas_catalogo.ervas
SET aliases = ARRAY['Quioiô']::text[]
WHERE id = 147;
UPDATE ervas_catalogo.ervas SET canonical_id = 147 WHERE id = 134;

-- A distribuição nativa no Brasil foi conferida nas páginas POWO citadas nas fichas.
UPDATE ervas_catalogo.ervas
SET is_brazil_native = true
WHERE id IN (2,4,6,9,23,29,37,43,51,55,58,130,135,152);

INSERT INTO ervas_catalogo.ervas
  (id,name,sci,emoji,cat,"desc",bath_uses,tea_uses,can_fumigate,orixas,colors,compat,incompat,
   img_url,recommended,contraindications,medical_sources,is_custom,aliases,is_brazil_native)
SELECT nextval('ervas_catalogo.ervas_id_seq'::regclass), v.name,v.sci,'🌱','erva',v.description,
       '[]','[]',0,'[]','[]','[]','[]',v.img_url,'[]',
       'Registro informativo. Não foram avaliadas dose, segurança, interações ou uso interno/tópico.',
       v.sources,0,v.aliases,true
FROM (VALUES
  ('Quebra-pedra','Phyllanthus niruri L.',
   'Espécie nativa de diferentes regiões do Brasil segundo a distribuição indicada por Kew POWO. Sem recomendação de uso nesta ficha.',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Phyllanthus_niruri_.jpg?width=640',
   'Identificação e distribuição nativa — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/194900-2. Foto: Challiyan · CC BY-SA 3.0 · Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Phyllanthus_niruri_.jpg',
   ARRAY[]::text[]),
  ('Pata-de-vaca','Bauhinia forficata Link',
   'Espécie nativa de regiões do Brasil segundo a distribuição indicada por Kew POWO. Sem recomendação de uso nesta ficha.',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Bauhinia_forficata.jpg?width=640',
   'Identificação e distribuição nativa — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/481315-1. Foto: Franz Xaver · CC BY-SA 3.0 · Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Bauhinia_forficata.jpg',
   ARRAY[]::text[]),
  ('Chapéu-de-couro','Aquarius grandiflorus (Cham. & Schltdl.) Christenh. & Byng',
   'Espécie de áreas úmidas, nativa do Sul do Brasil conforme Kew POWO. Echinodorus grandiflorus é um sinônimo botânico.',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Echinodorus_grandiflorus_kz04.jpg?width=640',
   'Identificação e distribuição — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/77182824-1. Foto: Krzysztof Ziarnek, Kenraiz · CC BY-SA 4.0 · Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Echinodorus_grandiflorus_kz04.jpg',
   ARRAY['Echinodorus grandiflorus']::text[]),
  ('Pau-pereira','Geissospermum laeve (Vell.) Miers',
   'Árvore nativa do Brasil conforme Kew POWO; Geissospermum vellosii consta como sinônimo. Sem recomendação de uso nesta ficha.',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Geissospermum_laeve_as_Geissospermum_vellosii.jpg?width=640',
   'Nome aceito, sinônimo e distribuição — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:79123-1. Imagem histórica: Flora Brasiliensis (1860), disponível pela Biodiversity Heritage Library/Wikimedia Commons; domínio público: https://commons.wikimedia.org/wiki/File:Geissospermum_laeve_as_Geissospermum_vellosii.jpg',
   ARRAY['Geissospermum vellosii']::text[])
) AS v(name,sci,description,img_url,sources,aliases);

