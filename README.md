# Zero Stage Profile API

A tiny REST API that returns my profile information along with a dynamic cat fact fetched from Cat Facts API.

## Features

- GET `/me` returns JSON in the exact required format
- Live timestamp in UTC ISO 8601
- Fetches a fresh cat fact per request from https://catfact.ninja/fact
- Graceful fallback if upstream API fails
- CORS, security headers, logging, optional rate limiting
- Tested with Jest + Supertest

## Tech stack

- Node.js + Express
- Axios for HTTP
- Helmet, CORS, Morgan, express-rate-limit
- Jest + Supertest

## Requirements mapping

- Endpoint: GET `/me` — returns 200 and `application/json`
- Response schema fields: `status`, `user.email`, `user.name`, `user.stack`, `timestamp`, `fact`
- Timestamp is dynamic current UTC in ISO 8601
- Cat fact fetched on each request (not cached). If the API fails, a fallback message is returned

## Setup

### 1) Clone and install

```bash
# from the repo root
npm install
```

### 2) Configure env

Copy to `.env` and set your details:

```env
PORT=3000
CORS_ORIGIN=*
HTTP_CLIENT_TIMEOUT_MS=5000
RATE_LIMIT_RPM=60
USER_EMAIL=your.email@example.com
USER_NAME=Your Full Name
USER_STACK=Node.js/Express
```

### 3) Run locally

```bash
npm run dev
```

Server starts on http://localhost:3000

Try the endpoint:

```bash
curl -i http://localhost:3000/me
```

### 4) Run tests

```bash
npm test
```

## API

GET `/me`

- 200 OK
- Content-Type: application/json
- Response body example:

```json
{
  "status": "success",
  "user": {
    "email": "your.email@example.com",
    "name": "Your Full Name",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-15T12:34:56.789Z",
  "fact": "Cats have five toes on their front paws, but only four on the back paws."
}
```

## Deployment

Any platform is fine except Vercel/Render (as forbidden). Suggested: Railway, Fly.io, Heroku, AWS, PaaS of choice. Ensure environment variables are set on the platform and expose port via `PORT`.

- Health check endpoint `/health` returns `{ "status": "ok" }` for platform probes.
- Consider tuning `RATE_LIMIT_RPM` for public deployments.

## Notes

- The app always returns 200 for `/me` with `status: "success"`. If the Cat Facts API is down, the `fact` field contains a friendly fallback string.
- Logging is enabled via morgan. Security headers via helmet.

## License

MIT
# profilecard
# catsfact
