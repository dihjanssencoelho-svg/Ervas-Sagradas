begin;

update ervas_catalogo.ervas
set img_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Anadenanthera_colubrina_tree.jpg?width=1280',
    img_credit = 'João Medeiros · CC BY 2.0',
    img_leaf_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Anadenanthera_colubrina-flowers_and_leaves.JPG?width=1280',
    img_leaf_credit = 'Zimbres · CC BY-SA 3.0',
    medical_sources = concat_ws(E'\n', nullif(medical_sources, ''),
      'Créditos das imagens — planta inteira: João Medeiros, “Anadenanthera colubrina tree.jpg”, Wikimedia Commons, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Anadenanthera_colubrina_tree.jpg',
      'Detalhe da folha e flores: Zimbres, “Anadenanthera colubrina-flowers and leaves.JPG”, Wikimedia Commons, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Anadenanthera_colubrina-flowers_and_leaves.JPG')
where id = 64 and sci = 'Anadenanthera colubrina';

update ervas_catalogo.ervas
set img_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/%C3%81rvore_de_Barbatim%C3%A3o.JPG?width=1280',
    img_credit = 'WOtP · CC BY-SA 3.0',
    img_leaf_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Barbatim%C3%A3o-leaves.jpg?width=1280',
    img_leaf_credit = 'Eurico Zimbres · CC BY-SA 3.0',
    medical_sources = concat_ws(E'\n', nullif(medical_sources, ''),
      'Créditos das imagens — planta inteira: WOtP, “Árvore de Barbatimão.JPG”, Wikimedia Commons, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:%C3%81rvore_de_Barbatim%C3%A3o.JPG',
      'Detalhe da folha: Eurico Zimbres, “Barbatimão-leaves.jpg”, Wikimedia Commons, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Barbatim%C3%A3o-leaves.jpg')
where id = 73 and sci = 'Stryphnodendron adstringens';

update ervas_catalogo.ervas
set img_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Psidium_guajava_Tree.jpg?width=1280',
    img_credit = 'Eran Finkle · CC BY 2.0',
    img_leaf_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Psidium_guajava_leaf_and_flower_JEG9384.jpg?width=1280',
    img_leaf_credit = 'PJeganathan · CC BY-SA 4.0',
    medical_sources = concat_ws(E'\n', nullif(medical_sources, ''),
      'Créditos das imagens — planta inteira: Eran Finkle, “Psidium guajava Tree.jpg”, Wikimedia Commons, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Psidium_guajava_Tree.jpg',
      'Detalhe da folha e flor: PJeganathan, “Psidium guajava leaf and flower JEG9384.jpg”, Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Psidium_guajava_leaf_and_flower_JEG9384.jpg')
where id = 131 and sci = 'Psidium guajava';

update ervas_catalogo.ervas
set img_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/%C3%81rbol_de_lim%C3%B3n.jpg?width=1280',
    img_credit = 'A01701617 · CC BY-SA 4.0',
    img_leaf_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Citrus_limon_-_leaf_with_winged_petiole.jpg?width=1280',
    img_leaf_credit = 'Eiku · CC BY-SA 4.0',
    medical_sources = concat_ws(E'\n', nullif(medical_sources, ''),
      'Créditos das imagens — planta inteira: A01701617, “Árbol de limón.jpg”, Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:%C3%81rbol_de_lim%C3%B3n.jpg',
      'Detalhe da folha: Eiku, “Citrus limon - leaf with winged petiole.jpg”, Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Citrus_limon_-_leaf_with_winged_petiole.jpg')
where id = 123 and sci = 'Citrus × limon';

update ervas_catalogo.ervas
set img_url = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Young_Orange_Tree_with_Green_Leaves_%28Citrus_%C3%97_sinensis%29.jpg/960px-Young_Orange_Tree_with_Green_Leaves_%28Citrus_%C3%97_sinensis%29.jpg',
    img_credit = 'Johnnybam · CC BY-SA 4.0',
    img_leaf_url = 'https://commons.wikimedia.org/wiki/Special:FilePath/Citrus-sinensis-follaje.jpg?width=1280',
    img_leaf_credit = 'Luis Fernández García · CC BY-SA 2.5 ES',
    medical_sources = concat_ws(E'\n', nullif(medical_sources, ''),
      'Créditos das imagens — planta inteira: Johnnybam, “Young Orange Tree with Green Leaves (Citrus × sinensis).jpg”, Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Young_Orange_Tree_with_Green_Leaves_%28Citrus_%C3%97_sinensis%29.jpg',
      'Detalhe da folha: Luis Fernández García, “Citrus-sinensis-follaje.jpg”, Wikimedia Commons, CC BY-SA 2.5 ES: https://commons.wikimedia.org/wiki/File:Citrus-sinensis-follaje.jpg')
where id = 122 and sci = 'Citrus sinensis';

notify pgrst, 'reload schema';
commit;