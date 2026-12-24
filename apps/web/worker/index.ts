interface AssetBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetBinding;
}

interface WebWorkerHandler {
  fetch(request: Request, env: Env): Promise<Response>;
}

const scriptSourcePattern = /(\bscript-src\s+[^;]*)(;|$)/;

function createNonce(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(18));
  return btoa(String.fromCharCode(...bytes));
}

export function addCspNonce(response: Response, nonce = createNonce()): Response {
  const headers = new Headers(response.headers);
  const policy = headers.get('Content-Security-Policy');

  if (!policy) {
    throw new Error('Cannot add a CSP nonce because the asset response has no CSP header.');
  }

  if (!scriptSourcePattern.test(policy)) {
    throw new Error('Cannot add a CSP nonce because the asset CSP has no script-src directive.');
  }

  headers.set(
    'Content-Security-Policy',
    policy.replace(scriptSourcePattern, `$1 'nonce-${nonce}'$2`),
  );

  return new Response(response.body, {
    headers,
    status: response.status,
    statusText: response.statusText,
  });
}

const handler: WebWorkerHandler = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get('Content-Type');

    return contentType?.startsWith('text/html') ? addCspNonce(response) : response;
  },
};

export default handler;
