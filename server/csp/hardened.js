/**
 * Owner: Sean Hicks
 * Area: Content-Security-Policy (hardened)
 * See: https://github.com/jfrank58-G6/Itis-3200-Project/issues/2
 */

// CSP blocks inline scripts and fetch() calls to other sites.
function hardenedCsp(req, res, next) {
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'");
  next();
}

module.exports = { hardenedCsp };
