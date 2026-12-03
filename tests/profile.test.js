const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  createTestApp,
  withServer,
  login,
  setCookieHeader,
} = require('./helpers/app');

describe('profile API', () => {
  it('serves profile pages with mode-scoped script and login links', async () => {
    const app = createTestApp();
    await withServer(app, async (baseUrl) => {
      for (const mode of ['vulnerable', 'hardened']) {
        const page = await fetch(`${baseUrl}/${mode}/profile/alice`);
        const html = await page.text();

        assert.equal(page.status, 200);
        assert.match(html, new RegExp(`<script src="/${mode}/profile\\.js"></script>`));
        assert.match(html, new RegExp(`href="/${mode}/login"`));

        const script = await fetch(`${baseUrl}/${mode}/profile.js`);
        assert.equal(script.status, 200);
      }
    });
  });

  it('returns the signed-in user profile from the profile page fallback route', async () => {
    const app = createTestApp();
    await withServer(app, async (baseUrl) => {
      const loginResponse = await login(baseUrl, 'hardened');
      const cookie = setCookieHeader(loginResponse.headers).split(';')[0];

      const response = await fetch(`${baseUrl}/hardened/api/profile`, {
        headers: { Cookie: cookie },
      });

      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), {
        username: 'alice',
        bio: 'Hello, I am Alice.',
      });
    });
  });

  it('requires a session for the profile page fallback route', async () => {
    const app = createTestApp();
    await withServer(app, async (baseUrl) => {
      const response = await fetch(`${baseUrl}/hardened/api/profile`);
      assert.equal(response.status, 401);
    });
  });

  it('returns the signed-in user profile in vulnerable mode too', async () => {
    const app = createTestApp();
    await withServer(app, async (baseUrl) => {
      const loginResponse = await login(baseUrl, 'vulnerable');
      const cookie = setCookieHeader(loginResponse.headers).split(';')[0];

      const response = await fetch(`${baseUrl}/vulnerable/api/profile`, {
        headers: { Cookie: cookie },
      });

      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), {
        username: 'alice',
        bio: 'Hello, I am Alice.',
      });
    });
  });
});
