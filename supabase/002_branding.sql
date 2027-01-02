-- Run after schema.sql. Then edit the single row in ember_restaurant_settings for the restaurant and redeploy.
alter table public.ember_restaurant_settings
 add column if not exists name text not null default 'ANS Fresh Taste Restaurant & Cafe',
 add column if not exists brand_top text not null default 'ANS',
 add column if not exists brand_sub text not null default 'FRESH TASTE',
 add column if not exists accent text not null default '#E8A838',
 add column if not exists phone text not null default '',
 add column if not exists location text not null default '',
 add column if not exists hours text not null default '';

-- one order prefix everywhere: ORD-
do $m$ declare f record; begin
 for f in select pg_get_functiondef(p.oid) d from pg_proc p join pg_namespace n on n.oid=p.pronamespace
  where n.nspname='public' and (p.prosrc like '%''EMB-''%' or p.prosrc like '%''ANS-''%') loop
  execute replace(replace(f.d,'''EMB-''','''ORD-'''),'''ANS-''','''ORD-''');
 end loop;
end $m$;
