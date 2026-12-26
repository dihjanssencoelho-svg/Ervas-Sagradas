-- Lote 5: Quebra-pedra (Phyllanthus niruri), fonte etnobotânica local.
update ervas_catalogo.ervas
set culture_review_status='documented_local',
    culture_source_url='https://dialnet.unirioja.es/descarga/articulo/10699057.pdf',
    "desc"='Estudo etnobotânico de um terreiro de Umbanda registra Quebra-pedra (Phyllanthus niruri) associada a descarrego espiritual e menciona chá no contexto local. A ficha não recomenda consumo ou preparo.',
    spiritual='No estudo etnobotânico do Terreiro de Umbanda Vovó Firmina de Nagô e Caboclo da Pedra Branca, Quebra-pedra (Phyllanthus niruri) foi associada a descarrego espiritual. A fonte registra chá na comunidade, sem recomendar consumo. É um registro local, não universal.',
    bath_uses='[]',
    tea_uses='["Descarrego espiritual (registro local; não é recomendação de consumo)"]',
    can_fumigate=0
where id=154
  and canonical_id is null;
