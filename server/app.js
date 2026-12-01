/**
 * Owner: Jordan Jacobs
 * Area: mount /vulnerable and /hardened
 * See: https://github.com/jfrank58-G6/Itis-3200-Project/issues/4
 */

const express = require('express');
const { createVulnerableSession } = require('./session/vulnerable');
const { createHardenedSession } = require('./session/hardened');
const { vulnerableCsp } = require('./csp/vulnerable');
const { hardenedCsp } = require('./csp/hardened');
const { createRoutes } = require('./routes');

function createApp(options = {}) {
  const app = express();

  const vulnRouter = express.Router();
  vulnRouter.use(createVulnerableSession());
  vulnRouter.use(vulnerableCsp);
  vulnRouter.use(createRoutes('vulnerable'));
  app.use('/vulnerable', vulnRouter);

  const hardRouter = express.Router();
  void options.forceSecureCookie;
  hardRouter.use(createHardenedSession());
  hardRouter.use(hardenedCsp);
  hardRouter.use(createRoutes('hardened'));
  app.use('/hardened', hardRouter);

  app.get('/', (_req, res) => {
    res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>ITIS 3200 demo</title></head>
<body>
  <h1>ITIS 3200 profile demo</h1>
  <p><a href="/vulnerable/login">Vulnerable mode</a></p>
  <p><a href="/hardened/login">Hardened mode</a></p>
</body>
</html>`);
  });

  return app;
}

module.exports = { createApp };
