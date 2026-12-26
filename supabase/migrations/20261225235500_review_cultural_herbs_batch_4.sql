-- Lote 4: Cravo, Laranjeira e Manjerona.
-- Revisão limitada às atribuições apresentadas para um terreiro específico.
update ervas_catalogo.ervas
set culture_review_status='documented_local',
    culture_source_url='https://dialnet.unirioja.es/descarga/articulo/10699057.pdf',
    "desc"=case id
      when 32 then 'Estudo etnobotânico de um terreiro de Umbanda registra o cravo-da-índia associado a limpezas e purificações espirituais. A fonte menciona chás e defumações na comunidade, sem orientar ingestão ou preparo.'
      when 122 then 'Estudo etnobotânico de um terreiro de Umbanda associa a laranjeira (Citrus sinensis) a limpeza e proteção espiritual. É uma atribuição local, não uma regra universal ou instrução de uso.'
      when 87 then 'Estudo etnobotânico de um terreiro de Umbanda associa a manjerona (Origanum majorana) a proteção espiritual e abertura de caminhos nos relacionamentos. O registro é local e não descreve preparo.'
    end,
    spiritual=case id
      when 32 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, o cravo-da-índia (Syzygium aromaticum) foi associado a limpezas e purificações espirituais. A fonte cita chás e defumações; isso não é recomendação de consumo ou inalação.'
      when 122 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a laranjeira (Citrus sinensis) foi associada a limpeza e proteção espiritual. Registro local, não universal e sem instrução de uso.'
      when 87 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a manjerona (Origanum majorana) foi associada a proteção espiritual e abertura de caminhos no campo dos relacionamentos amorosos. Registro local, não universal e sem instrução de uso.'
    end,
    bath_uses=case id
      when 32 then '[]'
      when 122 then '["Limpeza e proteção espiritual (registro local)"]'
      when 87 then '["Proteção espiritual e abertura de caminhos nos relacionamentos (registro local)"]'
    end,
    tea_uses=case when id=32
      then '["Limpeza e purificação espiritual (registro local; não é recomendação de consumo)"]'
      else '[]'
    end,
    can_fumigate=case when id=32 then 1 else 0 end
where id in (32,87,122)
  and canonical_id is null;
