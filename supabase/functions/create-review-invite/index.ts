import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = { 'Content-Type': 'application/json' };

const hashToken = async (token: string) => {
  const data = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
};

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: corsHeaders });
  if (request.headers.get('x-admin-key') !== Deno.env.get('REVIEW_ADMIN_KEY')) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });

  const { projectId, clientEmail, expiresInDays = 21 } = await request.json();
  if (!projectId || !clientEmail || !Number.isInteger(expiresInDays) || expiresInDays < 1 || expiresInDays > 90) {
    return new Response(JSON.stringify({ error: 'projectId, clientEmail, and expiresInDays (1-90) are required' }), { status: 400, headers: corsHeaders });
  }

  const rawToken = crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', '');
  const expiresAt = new Date(Date.now() + expiresInDays * 86_400_000).toISOString();
  const supabase = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
  const { error } = await supabase.from('review_invites').insert({
    project_id: projectId,
    client_email: String(clientEmail).trim().toLowerCase(),
    token_hash: await hashToken(rawToken),
    expires_at: expiresAt,
  });

  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 400, headers: corsHeaders });

  const siteUrl = (Deno.env.get('PUBLIC_SITE_URL') ?? '').replace(/\/$/, '');
  return new Response(JSON.stringify({ reviewUrl: `${siteUrl}/review/${rawToken}`, expiresAt }), { status: 201, headers: corsHeaders });
});
