begin;

alter table ervas_catalogo.ervas
  add column if not exists img_leaf_url text,
  add column if not exists img_credit text,
  add column if not exists img_leaf_credit text;

create or replace view public.ervas_fichas with (security_invoker = true) as
select id, name, sci, emoji, temp, elem, cat, "desc", spiritual,
       bath_uses, tea_uses, can_fumigate, fumig, orixas, colors,
       compat, incompat, preparo, img_url, recommended,
       contraindications, medical_sources, is_custom, created_at,
       aliases, canonical_id, is_brazil_native,
       img_leaf_url, img_credit, img_leaf_credit
from ervas_catalogo.ervas;

comment on column ervas_catalogo.ervas.img_leaf_url is
  'URL de imagem de detalhe da folha, complementar à imagem principal da espécie.';
comment on column ervas_catalogo.ervas.img_credit is
  'Autoria e licença da imagem principal, exibidas junto da imagem.';
comment on column ervas_catalogo.ervas.img_leaf_credit is
  'Autoria e licença da imagem de detalhe da folha, exibidas junto da imagem.';

update ervas_catalogo.ervas
set img_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Brazilian_pepper_tree.jpg?width=1280',
    img_credit = 'Dreamyshade · CC BY-SA 3.0',
    img_leaf_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Schinus_terebinthifolius_leaves.jpg?width=1024',
    img_leaf_credit = 'João Medeiros · CC BY 2.0',
    medical_sources = concat_ws(E'\n', nullif(medical_sources, ''),
      'Créditos das imagens — planta inteira: Dreamyshade, “Brazilian pepper tree.jpg”, Wikimedia Commons, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Brazilian_pepper_tree.jpg',
      'Detalhe da folha: João Medeiros, “Schinus terebinthifolius leaves.jpg”, Wikimedia Commons, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Schinus_terebinthifolius_leaves.jpg')
where id = 4 and sci = 'Schinus terebinthifolia';

update ervas_catalogo.ervas
set img_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Ficus_gomelleira_in_Caetit%C3%A9_Bahia.jpg?width=1280',
    img_credit = 'André Koehne · CC BY-SA 4.0',
    img_leaf_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Tropical_fig_tree_syconium.jpg?width=1280',
    img_leaf_credit = 'Thyrome · CC BY 4.0',
    medical_sources = concat_ws(E'\n', nullif(medical_sources, ''),
      'Créditos das imagens — planta inteira: André Koehne, “Ficus gomelleira in Caetité Bahia.jpg”, Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Ficus_gomelleira_in_Caetit%C3%A9_Bahia.jpg',
      'Detalhe da folha e fruto: Thyrome, “Tropical fig tree syconium.jpg”, Wikimedia Commons, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Tropical_fig_tree_syconium.jpg')
where id = 125 and sci = 'Ficus gomelleira';

notify pgrst, 'reload schema';
commit;