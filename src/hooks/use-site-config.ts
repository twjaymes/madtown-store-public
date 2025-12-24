'use client';

import { useEffect, useState } from 'react';
import type { SiteConfig } from '@/lib/types';
import { getSiteConfig } from '@/lib/config';

// This is a placeholder for the actual hook.
// In a real app, you would fetch this from a context or a client-side store.
export function useSiteConfig() {
  const [siteConfig, setSiteConfig] = useState<SiteConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSiteConfig()
      .then((config) => {
        setSiteConfig(config);
      })
      .catch((error) => {
        console.error('Failed to fetch site config:', error);
        // Set a default/fallback config if needed
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { siteConfig: siteConfig!, loading };
}
