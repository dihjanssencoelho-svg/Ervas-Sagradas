-- Lote 3: Boldo, Samambaia, Pitanga, Mangueira e Sálvia.
-- Uma fonte etnobotânica de um terreiro; registros locais, não universais.
update ervas_catalogo.ervas
set culture_review_status='documented_local',
    culture_source_url='https://dialnet.unirioja.es/descarga/articulo/10699057.pdf',
    "desc"=case id
      when 47 then 'Estudo etnobotânico de um terreiro de Umbanda associa o boldo a apaziguamento e purificação espiritual. O estudo também registra usos rituais comunitários; a ficha descreve esse contexto sem indicar ingestão ou preparo.'
      when 53 then 'Estudo etnobotânico de um terreiro de Umbanda registra a samambaia (Nephrolepis exaltata) associada a descarrego e proteção espiritual. É um registro local, sem regra universal ou instrução de uso.'
      when 130 then 'Estudo etnobotânico de um terreiro de Umbanda registra a pitanga (Eugenia uniflora) associada a proteção espiritual e abertura de caminhos. A fonte descreve práticas de uma comunidade específica.'
      when 132 then 'Estudo etnobotânico de um terreiro de Umbanda registra a mangueira (Mangifera indica) associada a proteção espiritual. A ficha resume a atribuição local sem generalizar para outras comunidades.'
      when 36 then 'Estudo etnobotânico de um terreiro de Umbanda registra a sálvia (Salvia officinalis) associada à proteção contra energias e espíritos negativos. É uma atribuição cultural local, não uma afirmação verificável ou instrução de uso.'
    end,
    spiritual=case id
      when 47 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, o boldo foi descrito como apaziguador e purificador de energias negativas. Registro local, não universal; a menção a chá no estudo não é recomendação de consumo.'
      when 53 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a samambaia (Nephrolepis exaltata) foi associada a descarrego e proteção espiritual. Registro local, não universal e sem instrução de uso.'
      when 130 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a pitanga (Eugenia uniflora) foi associada à proteção espiritual e à abertura de caminhos. Registro local, não universal e sem instrução de uso.'
      when 132 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a mangueira (Mangifera indica) foi associada à proteção espiritual. Registro local, não universal e sem instrução de uso.'
      when 36 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a sálvia (Salvia officinalis) foi associada à proteção contra energias e espíritos negativos. Registro local, não universal e sem instrução de uso.'
    end,
    bath_uses=case id
      when 47 then '["Apaziguamento e purificação espiritual (registro local)"]'
      when 53 then '["Descarrego e proteção espiritual (registro local)"]'
      when 130 then '["Proteção espiritual e abertura de caminhos (registro local)"]'
      when 132 then '["Proteção espiritual (registro local)"]'
      when 36 then '["Proteção contra energias e espíritos negativos (registro local)"]'
    end,
    tea_uses=case id
      when 47 then '["Apaziguamento e purificação espiritual (registro local; não é recomendação de consumo)"]'
      when 36 then '["Proteção espiritual (registro local; não é recomendação de consumo)"]'
      else tea_uses
    end,
    can_fumigate=case when id in (130,36) then 1 else 0 end
where id in (36,47,53,130,132)
  and canonical_id is null;
