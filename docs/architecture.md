# Frontend Architecture

## App surface

- `pages/` contains route entry points (Pages Router) and `pages/api/*` server handlers.
- `src/components/` contains UI building blocks for swap, liquidity, layout, and modals.
- `src/hooks/` and `src/state/` manage data loading and client state.
- `src/services/` wraps backend/API access.

## Server boundary

API routes under `pages/api/` validate origin/network inputs and inject server-side secrets.
Never expose `SOROSWAP_API_KEY` or `TEST_TOKENS_ADMIN_SECRET_KEY` via `NEXT_PUBLIC_*`.

## Observability

- `/api/health` for liveness
- `/api/ready` for config readiness
