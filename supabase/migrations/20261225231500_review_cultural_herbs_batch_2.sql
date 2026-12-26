-- Lote 2: Manjericão, Capim-Limão, Anis Estrelado e Alfavaca-cravo.
-- Fonte descreve práticas em um terreiro específico; os textos não são
-- afirmações universais nem receitas, tratamentos ou recomendações de consumo.
update ervas_catalogo.ervas
set culture_review_status = 'documented_local',
    culture_source_url = 'https://dialnet.unirioja.es/descarga/articulo/10699057.pdf',
    "desc" = case id
      when 12 then 'Estudo etnobotânico de um terreiro de Umbanda identifica o manjericão (Ocimum basilicum) entre as plantas do contexto litúrgico e o descreve como energizador e estimulante espiritual. Esse registro é local e não comprova efeito nem define prática universal.'
      when 24 then 'Estudo etnobotânico de um terreiro de Umbanda inclui capim-limão (Cymbopogon citratus) entre as plantas associadas a práticas litúrgicas. A fonte não estabelece nesta ficha uma finalidade espiritual específica ou regra para outras comunidades.'
      when 79 then 'Estudo etnobotânico de um terreiro de Umbanda associa o anis-estrelado à atração de bons espíritos e ao desenvolvimento mediúnico. O estudo registra chás e banhos na comunidade, sem transformar esses relatos em receita ou recomendação de consumo.'
      when 147 then 'Estudo etnobotânico de um terreiro de Umbanda registra alfavaca (Ocimum gratissimum) associada a descarrego e cura espiritual. A ficha descreve a atribuição relatada na comunidade, sem alegação de cura clínica ou orientação de preparo.'
    end,
    spiritual = case id
      when 12 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, o manjericão (Ocimum basilicum) foi descrito como energizador e estimulante espiritual. Registro local, sem comprovação de efeito e sem generalização para outras comunidades.'
      when 24 then 'O capim-limão (Cymbopogon citratus) aparece no estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca entre as plantas do contexto litúrgico. A fonte não define aqui uma finalidade espiritual individual; não é uma regra universal nem instrução de uso.'
      when 79 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, o anis-estrelado foi associado à atração de bons espíritos e ao desenvolvimento mediúnico. Registro local, não universal e sem instrução de uso.'
      when 147 then 'No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, a alfavaca (Ocimum gratissimum) foi associada a descarrego e relatos de cura espiritual. A fonte não comprova cura clínica e o registro não é universal.'
    end,
    bath_uses = case id
      when 12 then '[]'
      when 24 then '[]'
      when 79 then '["Associação espiritual registrada localmente; fonte cita banho ritual, sem indicar preparo"]'
      when 147 then '["Descarrego; registro local, sem indicar preparo"]'
    end,
    tea_uses = case id
      when 79 then '["Associação espiritual registrada localmente; fonte cita chá, sem recomendar consumo"]'
      else '[]'
    end,
    can_fumigate = case when id = 24 then 1 else 0 end
where id in (12, 24, 79, 147)
  and canonical_id is null;
