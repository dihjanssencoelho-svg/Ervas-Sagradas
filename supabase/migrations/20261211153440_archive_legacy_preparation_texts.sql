-- Archive preparation text removed from public fichas and record reviewed image corrections.
-- The historical table is private to the database and protected by RLS.

create table if not exists ervas_catalogo.revisao_preparos_historico (
  id bigint generated always as identity primary key,
  erva_id bigint not null,
  nome text not null,
  nome_cientifico text,
  conteudo_original text not null,
  motivo text not null,
  arquivado_em timestamptz not null default now(),
  unique (erva_id, conteudo_original)
);

alter table ervas_catalogo.revisao_preparos_historico enable row level security;
revoke all on table ervas_catalogo.revisao_preparos_historico from anon, authenticated;

with origem as (
  select id, name, sci, preparo
  from ervas_catalogo.ervas
  where canonical_id is null
    and nullif(trim(coalesce(preparo, '')), '') is not null
),
arquivados as (
  insert into ervas_catalogo.revisao_preparos_historico
    (erva_id, nome, nome_cientifico, conteudo_original, motivo)
  select id, name, sci, preparo,
    'Texto legado removido da ficha pública por conter instrução ou afirmação de preparo sem validação uniforme de segurança e/ou referência cultural.'
  from origem
  on conflict (erva_id, conteudo_original) do nothing
  returning erva_id
)
update ervas_catalogo.ervas e
set preparo = 'Esta ficha não recomenda preparo, ingestão, aplicação na pele, queima ou inalação. A segurança não foi avaliada; associações culturais dependem de fonte e tradição específicas.'
from arquivados a
where e.id = a.erva_id;

with revisao(nome, sci, imagem, credito) as (
  values
    ('Eucalipto', 'Eucalyptus globulus',
     'https://commons.wikimedia.org/wiki/Special:FilePath/Eucalipto_(Eucalyptus_globulus).jpg?width=640',
     'Crédito da imagem: Alx.zc, “Eucalipto (Eucalyptus globulus).jpg” — Wikimedia Commons, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Eucalipto_(Eucalyptus_globulus).jpg'),
    ('Espada-de-Santa-Bárbara', 'Dracaena reflexa var. angustifolia',
     'https://commons.wikimedia.org/wiki/Special:FilePath/Dracaena_reflexa_var._angustifolia_(Asparagaceae).jpg?width=640',
     'Crédito da imagem: Filo gèn'', “Dracaena reflexa var. angustifolia (Asparagaceae).jpg” — Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Dracaena_reflexa_var._angustifolia_(Asparagaceae).jpg'),
    ('Algas Marinhas', 'Sargassum sp.',
     'https://commons.wikimedia.org/wiki/Special:FilePath/Sargasso_seaweed_detail.jpg?width=640',
     'Crédito da imagem: Jonathan Wilkins, “Sargasso seaweed detail.jpg” — Wikimedia Commons, CC BY-SA 3.0; imagem ilustrativa do gênero, sem identificação de espécie: https://commons.wikimedia.org/wiki/File:Sargasso_seaweed_detail.jpg'),
    ('Casca de Laranja', 'Citrus × aurantium f. aurantium',
     'https://commons.wikimedia.org/wiki/Special:FilePath/Citrus-aurantium-fruit.JPG?width=640',
     'Crédito da imagem: Sten Porse, “Citrus-aurantium-fruit.JPG” — Wikimedia Commons, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Citrus-aurantium-fruit.JPG')
)
update ervas_catalogo.ervas e
set img_url = revisao.imagem,
    medical_sources = concat_ws(E'\\n', nullif(e.medical_sources, ''), revisao.credito)
from revisao
where e.name = revisao.nome
  and e.sci = revisao.sci
  and e.canonical_id is null
  and coalesce(e.medical_sources, '') not like '%' || revisao.credito || '%';

update ervas_catalogo.ervas
set fumig = 'Registro cultural desta ficha: associação à defumação de ambientes (fonte específica pendente); não é tratamento de pessoas ou doenças.'
where name = 'Eucalipto'
  and sci = 'Eucalyptus globulus'
  and canonical_id is null
  and fumig ilike '%doentes%';

update ervas_catalogo.ervas
set img_url = null,
    medical_sources = concat_ws(E'\\n', nullif(medical_sources, ''),
      'Outras fotografias da mesma espécie localizadas na Flora Digital (imagens 7175, 7176 e 7178); reutilização depende de autorização do fotógrafo, portanto mantidas fora do catálogo: https://floradigital.ufsc.br/open_sp.php?img=7175 ; https://floradigital.ufsc.br/open_sp.php?img=7176 ; https://floradigital.ufsc.br/open_sp.php?img=7178')
where name = 'Cipó-Cabeludo'
  and sci = 'Mikania hirsutissima'
  and canonical_id is null
  and img_url is null
  and coalesce(medical_sources, '') not like '%imagens 7175, 7176 e 7178%';
