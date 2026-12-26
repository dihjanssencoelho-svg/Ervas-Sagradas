alter table ervas_catalogo.ervas
  add column if not exists culture_review_status text not null default 'pending_source',
  add column if not exists culture_source_url text,
  add column if not exists img_detail_url text,
  add column if not exists img_detail_label text,
  add column if not exists img_detail_credit text;

alter table ervas_catalogo.ervas
  drop constraint if exists ervas_culture_review_status_check;
alter table ervas_catalogo.ervas
  add constraint ervas_culture_review_status_check
  check (culture_review_status in ('pending_source','documented_local','no_attribution'));

update ervas_catalogo.ervas
set culture_review_status='no_attribution'
where name in ('Erva-cidreira-brasileira','Tulsi','Quebra-pedra','Pata-de-vaca','Pau-pereira');

update ervas_catalogo.ervas
set culture_review_status='documented_local',
    culture_source_url='https://revistaetnobiologia.mx/index.php/etno/article/view/557'
where name in ('Macela','Artemísia','Hortelã-da-folha-grossa','Melissa','Milho','Pimenta-calabresa','Tabaco');

update ervas_catalogo.ervas
set img_detail_url='https://commons.wikimedia.org/wiki/Special:FilePath/Starr-090720-3199-Hymenaea_courbaril-flower_buds_and_leaves-West_Main_Wailuku-Maui_(24674875670).jpg?width=1280',
    img_detail_label='Folhas e botões florais',
    img_detail_credit='Forest & Kim Starr · CC BY 3.0 US · Wikimedia Commons'
where name='Jatobá' and canonical_id is null;

update ervas_catalogo.ervas
set img_detail_url='https://commons.wikimedia.org/wiki/Special:FilePath/Cedrus_libani_foliage_PAN.JPG?width=1280',
    img_detail_label='Detalhe da folhagem',
    img_detail_credit='Crusier · CC BY 3.0 · Wikimedia Commons'
where name='Cedro' and canonical_id is null;

create or replace view public.ervas_fichas as
select id,name,sci,emoji,temp,elem,cat,"desc",spiritual,bath_uses,tea_uses,can_fumigate,
       fumig,orixas,colors,compat,incompat,preparo,img_url,recommended,contraindications,
       medical_sources,is_custom,created_at,aliases,canonical_id,is_brazil_native,img_leaf_url,
       img_credit,img_leaf_credit,culture_review_status,culture_source_url,img_detail_url,
       img_detail_label,img_detail_credit
from ervas_catalogo.ervas;
