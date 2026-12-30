const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('node:path');
const { validateListing } = require('./lib/listing-policy');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: { directives: {
    defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'"],
    imgSrc: ["'self'", 'https:'], connectSrc: ["'self'"], fontSrc: ["'self'", 'data:'],
    objectSrc: ["'none'"], frameAncestors: ["'none'"]
  } }
}));
app.use(express.json({ limit: '32kb', strict: true }));
app.use('/api/', rateLimit({ windowMs: 60000, limit: 90, standardHeaders: true, legacyHeaders: false }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'TrustMarty', mode: 'foundation' }));
app.post('/api/auth/login', (_req, res) => res.status(501).json({ error: 'AUTH_NOT_CONFIGURED', message: 'Authentication is not configured yet.' }));
app.post('/api/auth/otp/verify', (_req, res) => res.status(501).json({ error: 'OTP_NOT_CONFIGURED', message: 'OTP provider is not configured.' }));
app.post('/api/auth/passkey/options', (_req, res) => res.status(501).json({ error: 'PASSKEY_NOT_CONFIGURED', message: 'Server-side WebAuthn is not configured.' }));

app.post('/api/listings', (req, res) => {
  const result = validateListing(req.body);
  if (!result.allowed) return res.status(422).json({ error: result.code, message: result.message });
  return res.status(501).json({
    error: 'LISTING_SUBMISSION_NOT_READY',
    message: 'Policy checks passed, but authenticated seller accounts, verified image storage, moderation and a persistent database are not configured. No listing was created.'
  });
});

app.use(express.static(path.join(__dirname, 'public')));
app.use((req, res) => req.path.startsWith('/api/')
  ? res.status(404).json({ error: 'API_ROUTE_NOT_FOUND' })
  : res.status(404).send('Page not found'));

app.use((err, _req, res, _next) => {
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'INVALID_JSON', message: 'Request body must contain valid JSON.' });
  if (err && err.type === 'entity.too.large') return res.status(413).json({ error: 'REQUEST_TOO_LARGE', message: 'Request body exceeds the 32 KB limit.' });
  return res.status(500).json({ error: 'INTERNAL_SERVER_ERROR', message: 'An unexpected server error occurred.' });
});

if (require.main === module) app.listen(PORT, '0.0.0.0', () => console.log('TrustMarty running on port ' + PORT));
module.exports = app;
