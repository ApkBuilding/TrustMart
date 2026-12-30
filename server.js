const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('node:path');
const { validateListing } = require('./lib/listing-policy');
const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'"], imgSrc: ["'self'", 'data:'], connectSrc: ["'self'"], fontSrc: ["'self'", 'data:'], objectSrc: ["'none'"], frameAncestors: ["'none'"] } } }));
app.use(express.json({ limit: '32kb' }));
app.use('/api/', rateLimit({ windowMs: 60000, limit: 90, standardHeaders: true, legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'TrustMarty', mode: 'foundation' }));
app.post('/api/auth/login', (_req, res) => res.status(501).json({ error: 'Authentication is not configured yet.' }));
app.post('/api/auth/otp/verify', (_req, res) => res.status(501).json({ error: 'OTP provider is not configured.' }));
app.post('/api/auth/passkey/options', (_req, res) => res.status(501).json({ error: 'Server-side WebAuthn is not configured.' }));
// Enforce the marketplace condition rule on the server, not only in the browser.
// A successful validation is not a published listing; authenticated listing creation is a later milestone.
app.post('/api/listings', (req, res) => {
  const result = validateListing(req.body);
  if (!result.allowed) return res.status(422).json({ error: result.code, message: result.message });
  return res.status(501).json({ error: 'LISTING_SUBMISSION_NOT_READY', message: 'This listing meets the initial policy checks, but seller authentication, image scanning, storage and review workflow are not configured yet.' });
});
app.use(express.static(path.join(__dirname, 'public')));
app.use((req, res) => req.path.startsWith('/api/') ? res.status(404).json({ error: 'API route not found' }) : res.status(404).send('Page not found'));
if (require.main === module) app.listen(PORT, '0.0.0.0', () => console.log('TrustMarty running on port ' + PORT));
module.exports = app;
