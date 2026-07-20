create policy "Public can read portfolio project titles"
on public.projects
for select
to anon, authenticated
using (true);
