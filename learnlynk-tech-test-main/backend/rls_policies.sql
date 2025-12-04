-- LearnLynk Tech Test - Task 2: RLS Policies on leads

alter table public.leads enable row level security;

-- Helper: JWT contains tenant_id, user_id, role.
-- Extract using: current_setting('request.jwt.claims', true)::jsonb

-- SELECT policy: counselors see their own leads or leads assigned to teams they belong to, admins see all tenant leads
create policy "leads_select_policy"
on public.leads
for select
using (
  (
    -- Admins can see all leads of their tenant
    (current_setting('request.jwt.claims', true)::jsonb->>'role')::text = 'admin'
    AND tenant_id = ((current_setting('request.jwt.claims', true)::jsonb->>'tenant_id')::uuid)
  )
  OR
  (
    -- Counselors see leads they own OR leads assigned to any team they belong to
    (current_setting('request.jwt.claims', true)::jsonb->>'role')::text = 'counselor'
    AND tenant_id = ((current_setting('request.jwt.claims', true)::jsonb->>'tenant_id')::uuid)
    AND (
      -- Leads they own
      owner_id = ((current_setting('request.jwt.claims', true)::jsonb->>'user_id')::uuid)
      OR
      -- Leads where the owner is in a team the counselor belongs to (leads "assigned" to that team)
      EXISTS (
        SELECT 1
        FROM public.user_teams ut_counselor
        INNER JOIN public.user_teams ut_owner ON ut_counselor.team_id = ut_owner.team_id
        INNER JOIN public.teams t ON ut_counselor.team_id = t.id
        WHERE ut_counselor.user_id = ((current_setting('request.jwt.claims', true)::jsonb->>'user_id')::uuid)
        AND ut_owner.user_id = owner_id
        AND t.tenant_id = ((current_setting('request.jwt.claims', true)::jsonb->>'tenant_id')::uuid)
      )
    )
  )
);

-- INSERT policy: allows counselors/admins to insert leads for their tenant
create policy "leads_insert_policy"
on public.leads
for insert
with check (
  (
    (current_setting('request.jwt.claims', true)::jsonb->>'role')::text IN ('admin', 'counselor')
    AND tenant_id = ((current_setting('request.jwt.claims', true)::jsonb->>'tenant_id')::uuid)
  )
);
