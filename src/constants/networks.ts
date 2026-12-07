export const NETWORKS = {
  MAINNET: 'mainnet',
  TESTNET: 'testnet',
  STANDALONE: 'standalone',
  FUTURENET: 'futurenet',
} as const;

export type SupportedNetwork = (typeof NETWORKS)[keyof typeof NETWORKS];

export const DEFAULT_NETWORK: SupportedNetwork = 'testnet';

export function isSupportedNetwork(value: string): value is SupportedNetwork {
  return Object.values(NETWORKS).includes(value as SupportedNetwork);
}
