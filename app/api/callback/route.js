// Step 2 of the Decap CMS GitHub OAuth handshake.
// GitHub redirects here with a code; we exchange it for a token and hand the token
// back to the Decap admin window through the postMessage protocol it expects.

export const dynamic = 'force-dynamic';

function handshakePage(status, payload) {
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;

  return `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /><title>Signing in…</title></head>
  <body style="background:#08090b;color:#8e959e;font-family:system-ui,sans-serif;padding:40px">
    <p>Completing sign-in…</p>
    <script>
      (function () {
        var message = ${JSON.stringify(message)};
        function receive(e) {
          if (window.opener) window.opener.postMessage(message, e.origin);
          window.removeEventListener('message', receive, false);
        }
        window.addEventListener('message', receive, false);
        if (window.opener) window.opener.postMessage('authorizing:github', '*');
      })();
    </script>
  </body>
</html>`;
}

function html(body, status = 200) {
  return new Response(body, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  const origin = process.env.SITE_URL || new URL(request.url).origin;

  if (!code) return html(handshakePage('error', { message: 'No code returned by GitHub.' }), 400);
  if (!clientId || !clientSecret) {
    return html(handshakePage('error', { message: 'OAuth environment variables are not set.' }), 500);
  }

  const response = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: `${origin}/api/callback`,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!data.access_token) {
    return html(
      handshakePage('error', { message: data.error_description || 'GitHub did not return a token.' }),
      400,
    );
  }

  return html(handshakePage('success', { token: data.access_token, provider: 'github' }));
}
