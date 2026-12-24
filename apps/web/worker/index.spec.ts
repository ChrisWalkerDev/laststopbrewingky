import { describe, expect, it } from 'vitest';
import worker, { addCspNonce } from './index';

describe('web asset worker', () => {
  it('adds a caller-provided nonce to the script policy', () => {
    const response = new Response('<html></html>', {
      headers: {
        'Content-Security-Policy': "default-src 'self'; script-src 'self'; object-src 'none'",
        'Content-Type': 'text/html',
      },
    });

    const secured = addCspNonce(response, 'fixed-test-nonce');

    expect(secured.headers.get('Content-Security-Policy')).toBe(
      "default-src 'self'; script-src 'self' 'nonce-fixed-test-nonce'; object-src 'none'",
    );
  });

  it('adds a nonce to HTML only', async () => {
    const assetResponse = new Response('<html></html>', {
      headers: {
        'Content-Security-Policy': "default-src 'self'; script-src 'self'",
        'Content-Type': 'text/html; charset=UTF-8',
      },
    });
    const env = {
      ASSETS: {
        fetch: async (): Promise<Response> => assetResponse,
      },
    };

    const response = await worker.fetch(new Request('https://www.example.test/'), env);

    expect(response.headers.get('Content-Security-Policy')).toMatch(
      /^default-src 'self'; script-src 'self' 'nonce-[A-Za-z0-9+/=]+'$/,
    );
  });

  it('returns non-HTML assets unchanged', async () => {
    const assetResponse = new Response('{"ok":true}', {
      headers: { 'Content-Type': 'application/json' },
    });
    const env = {
      ASSETS: {
        fetch: async (): Promise<Response> => assetResponse,
      },
    };

    const response = await worker.fetch(
      new Request('https://www.example.test/app-config.json'),
      env,
    );

    expect(response).toBe(assetResponse);
  });

  it('fails explicitly when the HTML CSP is missing', () => {
    expect(() =>
      addCspNonce(new Response('<html></html>', { headers: { 'Content-Type': 'text/html' } })),
    ).toThrow('asset response has no CSP header');
  });
});
