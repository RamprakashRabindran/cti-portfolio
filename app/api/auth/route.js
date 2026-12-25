// Step 1 of the Decap CMS GitHub OAuth handshake.
// Decap opens this URL in a popup; it forwards to GitHub's authorize screen.

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const origin = process.env.SITE_URL || new URL(request.url).origin;

  if (!clientId) {
    return new Response('GITHUB_OAUTH_CLIENT_ID is not set. See README step 5.', { status: 500 });
  }

  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', clientId);
  authorize.searchParams.set('redirect_uri', `${origin}/api/callback`);
  authorize.searchParams.set('scope', 'repo,user');
  authorize.searchParams.set('state', crypto.randomUUID());

  return Response.redirect(authorize.toString(), 302);
}
