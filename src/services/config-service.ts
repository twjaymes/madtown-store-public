import { fetchStoreConfig, StoreConfig } from '@/ai/flows/fetch-store-config';
import { unstable_cache as cache } from 'next/cache';

// Cache the store configuration for an hour.
export const getStoreConfig: () => Promise<StoreConfig> = cache(
  async () => {
    console.log('Fetching store configuration...');
    return await fetchStoreConfig();
  },
  ['store-config'],
  { revalidate: 3600 }
);
