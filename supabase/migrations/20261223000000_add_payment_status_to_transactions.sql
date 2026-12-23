alter table public.transactions
  add column if not exists payment_status text not null default 'pending';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'transactions_payment_status_check'
      and conrelid = 'public.transactions'::regclass
  ) then
    alter table public.transactions
      add constraint transactions_payment_status_check
      check (payment_status in ('paid', 'pending'));
  end if;
end
$$;

notify pgrst, 'reload schema';
