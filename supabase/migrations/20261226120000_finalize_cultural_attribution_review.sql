-- Cultural attribution audit: finish the current catalog review conservatively.
-- Sources document practices in two named Umbanda communities only; they are not universal prescriptions.
BEGIN;

WITH supported(id, source_url, spiritual, bath_uses, fumig, orixas, card_desc) AS (
  VALUES
  (4, 'https://doi.org/10.33448/rsd-v12i2.40317', 'No terreiro estudado em Teixeira de Freitas (BA), a aroeira (Schinus terebinthifolia) foi relacionada a banhos, passes, firmezas, pontos e mandalas. A fonte registra associações com Ogum, Iansã, Oxóssi, Oxum, Iemanjá, Oxalá e Maria Conga naquele terreiro; isso não define uma regra geral.', '["Banho","Passe","Firmeza","Ponto","Mandala"]', NULL, 'Ogum; Iansã; Oxóssi; Oxum; Iemanjá; Oxalá; Maria Conga', 'Registro etnobotânico localizado: práticas e associações descritas por uma comunidade de Umbanda em Teixeira de Freitas (BA).'),
  (8, 'https://doi.org/10.33448/rsd-v12i2.40317', 'No terreiro estudado em Teixeira de Freitas (BA), mamona foi registrada em práticas de descarrego e mandala. A ficha registra somente essa observação comunitária; não recomenda ingestão ou aplicação.', '["Descarrego","Mandala"]', NULL, 'Todos os orixás (registro do terreiro estudado)', 'Registro etnobotânico localizado; práticas descritas por uma comunidade específica.'),
  (9, 'https://doi.org/10.33448/rsd-v12i2.40317', 'No terreiro estudado em Teixeira de Freitas (BA), pinhão-roxo foi citado em banho, passe e firmeza. A fonte descreve a prática daquele terreiro e não estabelece uso universal.', '["Banho","Passe","Firmeza"]', NULL, 'Ogum; Iansã; Oxóssi; Xangô (registro do terreiro estudado)', 'Registro etnobotânico localizado; associações variam conforme a comunidade.'),
  (17, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No Terreiro Vovó Firmina de Nagô e Caboclo da Pedra Branca (Guarapuava, PR), patchouli foi associado a descarrego e desobsessão e registrado em defumações, oferendas e assentamentos na tronqueira. É um relato local, não uma orientação universal.', '[]', 'Registro de defumação no estudo local; não é instrução de preparo.', 'Exus; Pomba-giras (registro local)', 'Estudo etnobotânico local registra patchouli em práticas específicas de um terreiro de Umbanda em Guarapuava (PR).'),
  (19, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), camomila foi associada a calma e boas energias; a fonte registra chás, emplastos e oferendas como práticas locais. Esta ficha não recomenda consumo nem preparo.', '[]', '[]', 'Iemanjá; Oxalá; Oxum; Erês (registro local)', 'Registro cultural local de estudo etnobotânico; não é recomendação medicinal ou de preparo.'),
  (21, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), melissa (Melissa officinalis) foi descrita como calmante espiritual e registrada em chás, banhos, defumações e lavagem de fios de contas. Trata-se de um registro local, sem recomendação de consumo ou preparo.', '["Banho","Lavagem de fios de contas"]', 'Registrada no estudo local; sem instrução de preparo.', 'Pretos-velhos; Iemanjá; Oxalá; Oxum (registro local)', 'Registro cultural local para Melissa officinalis em um terreiro de Umbanda de Guarapuava (PR).'),
  (37, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), carqueja foi associada a descarrego espiritual; o estudo registra chá, bate-folhas e banho como práticas locais, sem constituir recomendação de preparo ou consumo.', '["Bate-folhas","Banho"]', NULL, 'Caboclos; Oxóssi; Ogum (registro local)', 'Registro etnobotânico localizado; sem orientação de preparo ou ingestão.'),
  (58, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), guaco foi relacionado a tranquilidade espiritual e registrado em banhos e bate-folhas. Esse registro descreve uma prática comunitária local.', '["Banho","Bate-folhas"]', NULL, 'Caboclos; Pretos-velhos; Oxóssi (registro local)', 'Registro etnobotânico localizado para guaco; não representa todas as casas.'),
  (59, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), calêndula foi associada a limpeza e purificação espiritual e registrada em chás, banhos e emplastos como práticas locais. Não é recomendação de consumo ou aplicação.', '["Banho"]', NULL, 'Iemanjá; Nanã; Oxum; Erês (registro local)', 'Registro cultural local de um terreiro de Umbanda; não é recomendação médica.'),
  (89, 'https://doi.org/10.33448/rsd-v12i2.40317', 'No terreiro estudado em Teixeira de Freitas (BA), erva-de-santa-luzia foi citada, mas o artigo não informou uso ritualístico específico. A ficha não atribui finalidade espiritual sem esse dado.', '[]', NULL, NULL, 'A espécie aparece no levantamento etnobotânico; a fonte não informa finalidade ritualística específica.'),
  (94, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), babosa foi associada a energia espiritual e bons negócios; o estudo registra banhos e emplastos como prática local. Não é uma recomendação de uso.', '["Banho"]', NULL, 'Pretos-velhos; Oxalá (registro local)', 'Registro cultural local; sem recomendação medicinal ou de preparo.'),
  (126, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), dendezeiro foi associado a descarregos, limpeza espiritual e consultas oraculares, em práticas descritas pela comunidade. A ficha não orienta ingestão ou aplicação.', '["Descarrego","Consulta oracular"]', NULL, 'Ifá; Oxum; Ogum; Exu; Pomba-gira (registro local)', 'Registro etnobotânico local de práticas associadas ao dendezeiro.'),
  (144, 'https://www.revistaetnobiologia.mx/index.php/etno/article/download/557/493', 'No terreiro estudado em Guarapuava (PR), cravo-da-índia foi associado a limpeza e purificação espiritual e registrado em chás e defumações como práticas locais. Não é recomendação de consumo ou preparo.', '[]', 'Registrada como prática local; sem instrução de preparo.', 'Pretos-velhos; Oxalá; Omolu (registro local)', 'Registro cultural localizado; associações não são universais.'),
  (152, 'https://doi.org/10.33448/rsd-v12i2.40317', 'No terreiro estudado em Teixeira de Freitas (BA), Lippia alba (erva-cidreira) foi registrada em banho, passe, firmeza e ponto. A associação descrita é local e não deve ser generalizada.', '["Banho","Passe","Firmeza","Ponto"]', NULL, 'Oxum; Oxóssi; Iemanjá (registro do terreiro estudado)', 'Registro etnobotânico localizado para Lippia alba em uma comunidade de Umbanda.'),
  (16, 'https://doi.org/10.33448/rsd-v12i2.40317', 'O estudo do terreiro de Teixeira de Freitas (BA) registra rosas (Rosa sp.) em banhos. A fonte não diferencia cores; por isso, esta ficha não atribui significado específico à rosa amarela.', '["Banho"]', NULL, 'Oxum (registro de Rosa sp. no terreiro estudado)', 'A fonte registra Rosa sp. em banho, sem diferenciar cores ou atribuir significado específico à variedade amarela.'),
  (46, 'https://doi.org/10.33448/rsd-v12i2.40317', 'Estudos de dois terreiros registram Rosa sp. em práticas locais, incluindo banho. A fonte não sustenta significados específicos por cor; esta ficha não os presume.', '["Banho"]', NULL, 'Todos os orixás (registro local de Rosa sp.)', 'A fonte registra Rosa sp. em banho, sem diferenciar cores ou atribuir significado específico à variedade branca.'),
  (11, 'https://doi.org/10.33448/rsd-v12i2.40317', 'Estudos de terreiros registram Rosa sp. em práticas locais, incluindo banho. A fonte não sustenta significado específico por cor; esta ficha não o presume.', '["Banho"]', NULL, 'Pomba-gira (registro local de Rosa sp.)', 'A fonte registra Rosa sp. em banho, sem diferenciar cores ou atribuir significado específico à variedade vermelha.')
)
UPDATE ervas_catalogo.ervas e
SET culture_review_status='documented_local',
    culture_source_url=s.source_url,
    spiritual=s.spiritual,
    bath_uses=s.bath_uses,
    fumig=s.fumig,
    orixas=s.orixas,
    "desc"=s.card_desc
FROM supported s
WHERE e.id=s.id AND e.culture_review_status IN ('pending_source','no_attribution');

-- No source-specific ritual attribution could be substantiated for the remaining pending records.
-- Remove unverified spiritual claims and practices from active fields while keeping each plant in the catalog.
UPDATE ervas_catalogo.ervas
SET culture_review_status='no_attribution',
    culture_source_url=NULL,
    spiritual='Nenhuma atribuição cultural/comunitária específica foi documentada nas fontes consultadas nesta revisão. Isso não significa que tal tradição não exista; a ficha aguarda fonte comunitária identificada.',
    bath_uses='[]',
    fumig=NULL,
    orixas=NULL,
    "desc"='Sem atribuição cultural específica documentada nas fontes consultadas. Usos podem variar entre comunidades; esta ficha não presume uma prática ritual.'
WHERE culture_review_status='pending_source';

-- Keep the public ritual-mode badges aligned with the source audit.
UPDATE ervas_catalogo.ervas
SET recommended=CASE id
  WHEN 4 THEN '["banho"]'
  WHEN 8 THEN '[]'
  WHEN 9 THEN '["banho"]'
  WHEN 17 THEN '["defumacao"]'
  WHEN 19 THEN '["cha"]'
  WHEN 21 THEN '["banho","cha","defumacao"]'
  WHEN 37 THEN '["banho","cha"]'
  WHEN 58 THEN '["banho"]'
  WHEN 59 THEN '["banho","cha"]'
  WHEN 89 THEN '[]'
  WHEN 94 THEN '["banho"]'
  WHEN 126 THEN '["banho"]'
  WHEN 144 THEN '["cha","defumacao"]'
  WHEN 152 THEN '["banho","cha"]'
  WHEN 16 THEN '["banho"]'
  WHEN 46 THEN '["banho"]'
  WHEN 11 THEN '["banho"]'
END
WHERE culture_review_status='documented_local'
  AND id IN (4,8,9,17,19,21,37,58,59,89,94,126,144,152,16,46,11);

UPDATE ervas_catalogo.ervas
SET recommended='[]'
WHERE culture_review_status='no_attribution';

-- Clear inherited ritual flags and compatibility suggestions where no attribution is documented.
UPDATE ervas_catalogo.ervas
SET can_fumigate=0,
    tea_uses='[]',
    compat='[]',
    incompat='[]'
WHERE culture_review_status='no_attribution';

UPDATE ervas_catalogo.ervas
SET can_fumigate=CASE WHEN id IN (21,144) THEN 1 ELSE 0 END,
    compat='[]',
    incompat='[]'
WHERE culture_review_status='documented_local'
  AND id IN (4,8,9,17,19,21,37,58,59,89,94,126,144,152,16,46,11);

UPDATE ervas_catalogo.ervas
SET temp=NULL,
    elem=NULL,
    colors='[]'
WHERE culture_review_status='no_attribution';

COMMIT;
