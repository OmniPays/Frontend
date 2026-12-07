import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const hasBackendUrl = Boolean(process.env.NEXT_PUBLIC_BACKEND_URL);
  const hasApiUrl = Boolean(process.env.SOROSWAP_API_URL);
  const ready = hasBackendUrl && hasApiUrl;

  res.status(ready ? 200 : 503).json({
    status: ready ? 'ready' : 'degraded',
    checks: {
      backendUrl: hasBackendUrl,
      soroswapApiUrl: hasApiUrl,
    },
    timestamp: new Date().toISOString(),
  });
}
