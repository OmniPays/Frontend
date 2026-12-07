# Operations

## Health check

- `GET /api/health` returns service status and timestamp for uptime monitors.
- `GET /api/ready` reports basic configuration readiness for backend/API integration.

## Environment safety

- Keep `SOROSWAP_API_KEY` and `TEST_TOKENS_ADMIN_SECRET_KEY` server-only.
- Set `ALLOWED_ORIGINS` to deployed frontend origins.
- Keep `MINT_ALLOWED_CONTRACTS` minimal and explicit.

## Deployment checklist

1. Set build-time `NEXT_PUBLIC_*` values.
2. Set server runtime secrets.
3. Run `yarn build`.
4. Verify `/`, swap flow, and `/api/health`.
