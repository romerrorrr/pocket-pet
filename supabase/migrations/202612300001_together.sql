-- A single installation for two phones. Only the edge process accesses these tables.
create schema if not exists pocket_pair;
revoke all on schema pocket_pair from public, anon, authenticated;
create table pocket_pair.link (
 slot integer primary key check(slot=1), pair text not null unique,
 a text not null, b text, proof text, deadline bigint not null,
 approved integer not null default 0, seq integer not null default 0
);
create table pocket_pair.post (
 pair text not null references pocket_pair.link(pair) on delete cascade,
 seq integer not null, sender text not null, id text not null, gate text not null,
 opens bigint not null, box text not null, primary key(pair,seq), unique(pair,sender,id)
);
create index gate_check on pocket_pair.post(pair,gate,sender);
alter table pocket_pair.link enable row level security;
alter table pocket_pair.post enable row level security;
revoke all on all tables in schema pocket_pair from public, anon, authenticated;

-- Only the project owner can issue a fresh activation code in SQL Editor.
create table pocket_pair.activation (slot integer primary key check(slot=1), digest text not null, expires timestamptz not null);
alter table pocket_pair.activation enable row level security;
revoke all on pocket_pair.activation from public, anon, authenticated;
create function pocket_pair.activate() returns text language plpgsql security invoker set search_path='' as $$
declare
  code text := replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-','');
begin
  perform pg_advisory_xact_lock(27418561);
  if exists (select from pocket_pair.link where approved=1) then raise exception 'already linked'; end if;
  insert into pocket_pair.activation values (1, encode(sha256(convert_to(code,'UTF8')),'hex'), now()+interval '30 minutes')
  on conflict (slot) do update set digest=excluded.digest, expires=excluded.expires;
  return code;
end;
$$;
revoke all on function pocket_pair.activate() from public, anon, authenticated;
