-- Lote 1 da revisão cultural: Arruda, Guiné, Espada-de-São-Jorge,
-- Comigo-Ninguém-Pode e Alecrim.
-- Fonte etnobotânica de um terreiro específico; os textos não generalizam
-- as associações e não são instruções de preparo ou uso.
update ervas_catalogo.ervas
set culture_review_status = 'documented_local',
    culture_source_url = 'https://dialnet.unirioja.es/descarga/articulo/10699057.pdf',
    spiritual = case id
      when 1 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a arruda foi associada a limpezas e purificações espirituais. A tabela registra chás, banhos, defumações, oferendas, assentamentos e lavagem dos fios de contas. É um registro local, não uma regra universal nem instrução de uso.'
      when 2 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a guiné foi associada a descarrego e proteção espiritual. A tabela registra banhos, defumações, oferendas, lavagem de guias e assentamentos. É um registro local; a alegação específica de afastar obsessores não foi confirmada por essa fonte.'
      when 3 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a espada-de-São-Jorge foi associada a descarrego e proteção espiritual. A tabela registra banhos, defumações, bate-folhas, oferendas, assentamentos e lavagem de atabaques. É um registro local, não uma regra universal nem instrução de uso.'
      when 5 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, comigo-ninguém-pode foi associada a descarrego e fortalecimento espiritual. A tabela registra banhos, defumações e assentamentos na entrada do terreiro. É um registro local, não uma regra universal nem instrução de uso.'
      when 30 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, o alecrim foi associado ao bem-estar e a sentimentos como alegria, amor e fraternidade. A tabela registra chás, defumações, banhos, oferendas, assentamentos e lavagem dos fios de contas. É um registro local; a fonte não valida alegações sobre larvas astrais nem recomenda ingestão ou outros modos de uso.'
    end,
    bath_uses = case id
      when 1 then '["Limpezas e purificações espirituais (registro local)"]'
      when 2 then '["Descarrego e proteção espiritual (registro local)"]'
      when 3 then '["Descarrego e proteção espiritual (registro local)"]'
      when 5 then '["Descarrego e fortalecimento espiritual (registro local)"]'
      when 30 then '["Bem-estar; alegria, amor e fraternidade (registro local)"]'
    end,
    tea_uses = case when id = 30
      then '["Bem-estar; alegria, amor e fraternidade (registro local; não é recomendação de consumo)"]'
      else '[]'
    end,
    can_fumigate = 1
where id in (1, 2, 3, 5, 30)
  and canonical_id is null;
