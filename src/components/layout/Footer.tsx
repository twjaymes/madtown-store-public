'use client';

import { useSiteConfig } from '@/hooks/use-site-config';

export function Footer() {
  const { siteConfig, loading } = useSiteConfig();

  if (loading) {
    // You can return a loading skeleton here if you want
    return null;
  }

  return (
    <footer className="py-6 md:px-8 md:py-0">
      <div className="container flex flex-col items-center justify-center md:h-24 md:flex-row">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
          {siteConfig.footerText}
        </p>
      </div>
    </footer>
  );
}
