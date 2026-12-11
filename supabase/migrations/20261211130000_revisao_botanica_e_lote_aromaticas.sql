with revisao(nome, fonte) as (
  values ('Arruda', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/775099-1
Foto: Jfmontero2000 · CC BY-SA 4.0 · Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Planta_de_Ruda.jpg'),
         ('Alecrim', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/457138-1'),
         ('Manjericão', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/452874-1'),
         ('Cravo', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/601421-1'),
         ('Louro', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/465049-1'),
         ('Tomilho', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/461765-1'),
         ('Hortelã', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/450969-1'),
         ('Lavanda', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/449008-1'),
         ('Gengibre', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/798372-1'),
         ('Urucum', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/33335-2'),
         ('Canela', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/463752-1'),
         ('Orégano', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/453395-1'),
         ('Sálvia', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/456833-1'),
         ('Erva-Mate', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/315555-2'),
         ('Erva-Baleeira', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/262640-2'),
         ('Pitanga', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/596263-1'),
         ('Jatobá', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/125420-2'),
         ('Quioiô', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/452969-1'),
         ('Camomila', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/154715-2'),
         ('Manjerona', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/453303-1')
)
update ervas_catalogo.ervas e
set medical_sources = revisao.fonte,
    img_url = case when revisao.nome = 'Arruda' then 'https://commons.wikimedia.org/wiki/Special:FilePath/Planta_de_Ruda.jpg?width=640' else e.img_url end
from revisao
where e.name = revisao.nome
  and (e.medical_sources is null or btrim(e.medical_sources) = '' or e.medical_sources ilike 'Sem referência específica%');

with novas(name,sci,descricao,img_url,fontes) as (
  values ('Lúcia-lima', 'Aloysia citrodora Paláu', 'Arbusto aromático da família Verbenaceae. A espécie também aparece em referências botânicas sob o sinônimo Lippia citrodora.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Aloysia_citrodora%2C_2026.jpg?width=640', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/1015994-1
Foto: 9noe · CC BY-SA 4.0 · Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Aloysia_citrodora%2C_2026.jpg'),
         ('Erva-cidreira-brasileira', 'Lippia alba (Mill.) N.E.Br. ex Britton & P.Wilson', 'Arbusto ou subarbusto aromático da família Verbenaceae, nativo de regiões tropicais e subtropicais das Américas, com ocorrência registrada no Brasil.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Lippia_alba.jpg?width=640', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/141020-2
Foto: João Medeiros · CC BY 2.0 · Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Lippia_alba.jpg'),
         ('Tulsi', 'Ocimum tenuiflorum L.', 'Espécie do gênero Ocimum e da família Lamiaceae, também conhecida como manjericão-sagrado. A fotografia documenta a inflorescência.', 'https://commons.wikimedia.org/wiki/Special:FilePath/Ocimum_tenuiflorum_flower.jpg?width=640', 'Identificação botânica — Plants of the World Online (Kew): https://powo.science.kew.org/taxon/453130-1
Foto: Abhishek Jacob · CC BY-SA 2.0 · Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Ocimum_tenuiflorum_flower.jpg')
)
insert into ervas_catalogo.ervas (name,sci,cat,"desc",img_url,medical_sources,contraindications)
select n.name,n.sci,'erva',n.descricao,n.img_url,n.fontes,'Ficha de identificação botânica. Segurança de uso não avaliada.'
from novas n
where not exists (
  select 1 from ervas_catalogo.ervas e
  where lower(e.name)=lower(n.name)
     or lower(e.sci) like lower(split_part(n.sci,' ',1)||' '||split_part(n.sci,' ',2))||'%'
);
