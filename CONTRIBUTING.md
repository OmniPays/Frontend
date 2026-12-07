# Contributing to OmniPays Frontend

## Development workflow

1. Fork the repository and create a focused branch from `main`.
2. Install dependencies with `yarn install` (or `npx -y yarn@1.22.22 install`).
3. Copy `.env.local.example` to `.env.local` and fill in required values.
4. Run `yarn dev` and keep changes scoped to a single concern.

## Quality checks

Before opening a pull request, run:

```bash
yarn lint
yarn test:unit
yarn build
```

If your change affects wallet or swap flows, also run the relevant Cypress specs against a running app.

## Coding guidelines

- Use the Next.js Pages Router conventions already present in `pages/`.
- Keep server-only secrets out of `NEXT_PUBLIC_*` variables.
- Prefer small, composable components in `src/components/`.
- Add or update unit tests for pure helpers in `src/functions/` and `src/helpers/`.
- Do not commit real credentials, private keys, or local `.env` files.

## Commit messages

Use clear, imperative commit messages (for example: `fix: guard quote params` or `docs: clarify local setup`).

## Security

Never expose API keys or admin secrets in client bundles. Report sensitive issues privately to the maintainers.
