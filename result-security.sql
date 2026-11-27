-- ব্যক্তিগত ফলাফল সুরক্ষা — Supabase > SQL Editor-এ একবার পুরোটা চালান।
-- ফল: লগইন ছাড়া কেউ ফলাফলের পুরো তালিকা পড়তে পারবে না; শুধু পরীক্ষা + জামাত + রোল দিয়ে একজনের ফলাফল পাবে।
-- (লগইন করা অ্যাডমিন আগের মতোই সব দেখতে পারবেন।)

do $$ begin
  if not (select relrowsecurity from pg_class where oid = 'public.items'::regclass) then
    raise exception 'items টেবিলে Row Level Security চালু নেই। আগে RLS ও পলিসি সেট করুন।';
  end if;
end $$;

drop policy if exists result_private on public.items;
create policy result_private on public.items
  as restrictive for select to anon
  using (type <> 'result');

create or replace function public.result_exams()
returns table (exam_id text, exam text)
language sql stable security definer set search_path = public as $$
  select coalesce(nullif(data->>'examId',''), data->>'exam'), max(data->>'exam')
  from items where type = 'result'
  group by 1
  order by max(created_at) desc
$$;

create or replace function public.result_lookup(p_exam text, p_cls text, p_roll text)
returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', id, 'data', data::jsonb)
  from items
  where type = 'result'
    and coalesce(nullif(data->>'examId',''), data->>'exam') = p_exam
    and data->>'cls' = p_cls
    and trim(p_roll) <> ''
    and regexp_replace(translate(trim(data->>'roll'), '০১২৩৪৫৬৭৮৯', '0123456789'), '^0+(?=\d)', '')
      = regexp_replace(translate(trim(p_roll),        '০১২৩৪৫৬৭৮৯', '0123456789'), '^0+(?=\d)', '')
  order by created_at desc
  limit 1
$$;

revoke all on function public.result_exams() from public;
revoke all on function public.result_lookup(text,text,text) from public;
grant execute on function public.result_exams() to anon, authenticated;
grant execute on function public.result_lookup(text,text,text) to anon, authenticated;
