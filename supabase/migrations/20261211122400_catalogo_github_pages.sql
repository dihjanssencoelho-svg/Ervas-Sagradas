begin;
create view public.ervas_fichas with (security_invoker = true) as
select id, name, sci, emoji, temp, elem, cat, "desc", spiritual,
       bath_uses, tea_uses, can_fumigate, fumig, orixas, colors,
       compat, incompat, preparo, img_url, recommended,
       contraindications, medical_sources, is_custom, created_at
from ervas_catalogo.ervas;

revoke all on public.ervas_fichas from public, anon, authenticated, service_role;
grant usage on schema ervas_catalogo to anon, authenticated;
grant select on ervas_catalogo.ervas, public.ervas_fichas to anon, authenticated;
grant usage on sequence ervas_catalogo.ervas_id_seq to authenticated;

grant insert (name,sci,emoji,temp,elem,cat,"desc",spiritual,bath_uses,tea_uses,can_fumigate,fumig,orixas,colors,compat,incompat,preparo,img_url,recommended,contraindications,medical_sources,is_custom),
      update (name,sci,emoji,temp,elem,cat,"desc",spiritual,bath_uses,tea_uses,can_fumigate,fumig,orixas,colors,compat,incompat,preparo,img_url,recommended,contraindications,medical_sources),
      delete on ervas_catalogo.ervas, public.ervas_fichas to authenticated;

create policy ervas_leitura_publica on ervas_catalogo.ervas
for select to anon, authenticated using (true);

create policy ervas_inclusao_admin on ervas_catalogo.ervas
for insert to authenticated
with check (is_custom = 1 and (select auth.jwt()->'app_metadata'->>'ervas_admin') = 'true');

create policy ervas_edicao_admin on ervas_catalogo.ervas
for update to authenticated
using ((select auth.jwt()->'app_metadata'->>'ervas_admin') = 'true')
with check ((select auth.jwt()->'app_metadata'->>'ervas_admin') = 'true');

create policy ervas_exclusao_admin on ervas_catalogo.ervas
for delete to authenticated
using ((select auth.jwt()->'app_metadata'->>'ervas_admin') = 'true');

notify pgrst, 'reload schema';
commit;
