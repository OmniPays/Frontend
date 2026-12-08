# Security Policy

## Supported versions

The `main` branch is the actively supported branch. Security fixes are applied there first.

## Reporting a vulnerability

Please report vulnerabilities privately to the OmniPays maintainers. Do not open a public issue for sensitive reports.

Include:
- A clear description of the issue and impact
- Steps to reproduce or a proof of concept
- Affected commit, branch, or release
- Any suggested mitigation

## Secret handling

- Never commit `.env` files or secret keys.
- `NEXT_PUBLIC_*` variables are exposed to browsers; keep secrets server-only.
- `TEST_TOKENS_ADMIN_SECRET_KEY` and `SOROSWAP_API_KEY` must only be configured in server environments.
- Rotate credentials immediately if accidental exposure is suspected.
- Never expose `SOROSWAP_API_KEY` or mint/admin secrets in `NEXT_PUBLIC_*` variables.
- Validate and restrict CORS origins for API routes.
