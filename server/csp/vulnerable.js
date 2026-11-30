/**
 * Owner: Sean Hicks
 * Area: Content-Security-Policy (vulnerable / omit header)
 * See: https://github.com/jfrank58-G6/Itis-3200-Project/issues/2
 */

// No CSP header here, so the XSS attack can run for the demo.
function vulnerableCsp(req, res, next) {
  next();
}

module.exports = { vulnerableCsp };
