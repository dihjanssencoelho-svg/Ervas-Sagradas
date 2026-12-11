# Ervas Sagradas

Catálogo público de espécies e registros culturais, mantido como site estático no GitHub Pages e com dados no Supabase.

## Produção

- Site: https://dihjanssencoelho-svg.github.io/Ervas-Sagradas/
- A publicação do branch `supabase-github-pages` usa a pasta `docs/`.
- O frontend consulta a view pública `public.ervas_fichas`; os registros ficam em `ervas_catalogo.ervas`.
- As alterações administrativas exigem uma sessão Supabase com `app_metadata.ervas_admin = true`.
- Sugestões públicas entram em `public.catalog_suggestions`, permanecem privadas e só podem ser lidas/revisadas por administradores.
- Migrações Supabase ficam em `supabase/migrations/`. Nunca coloque chaves secretas no site; o frontend usa apenas a chave publicável.

## Conteúdo e revisão

O Plants of the World Online (Kew) é usado para conferir nomes científicos e distribuição. Essa fonte taxonômica não valida alegações medicinais ou culturais. Imagens externas devem manter crédito, licença e link para a página de origem. Nomes populares podem ser ambíguos; relações entre nomes não removem os IDs antigos.

Consulte [o glossário](docs/glossario.html) para entender os rótulos editoriais do catálogo.

## Arquivos legados

A raiz ainda contém a aplicação Flask e a configuração do serviço antigo no Render. A publicação atual é a versão estática em `docs/`; não configure um novo serviço Render para essa versão.

## Histórico

A estrutura anterior foi migrada para GitHub Pages + Supabase. As fichas são ampliadas por lotes, com fontes e créditos, e as contribuições externas passam por revisão.
