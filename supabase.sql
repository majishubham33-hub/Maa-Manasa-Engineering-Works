create table mmew_reviews(id bigint generated always as identity primary key,
 name text not null check(length(trim(name)) between 2 and 60),
 rating int not null check(rating between 1 and 5),
 body text not null check(length(trim(body)) between 10 and 500),
 status text not null default 'pending' check(status in('pending','approved','rejected')),
 created_at timestamptz not null default now());
alter table mmew_reviews enable row level security;
revoke all on mmew_reviews from anon,authenticated;
grant select on mmew_reviews to anon;
grant insert(name,rating,body) on mmew_reviews to anon;
create policy read_ok on mmew_reviews for select to anon using(status='approved');
create policy add_pending on mmew_reviews for insert to anon with check(status='pending');
create function mmew_limit() returns trigger language plpgsql security definer set search_path=public as $$
begin if (select count(*) from mmew_reviews where created_at>now()-interval '10 minutes')>=5 then raise exception 'too many'; end if; return new; end $$;
create trigger mmew_limit before insert on mmew_reviews for each row execute function mmew_limit();
