import { siteConfig } from '@/lib/config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <article>
      <h1 className="font-headline text-4xl font-bold mb-8">{siteConfig.about.title}</h1>
      <p className="text-lg text-muted-foreground leading-relaxed">
        {siteConfig.about.content}
      </p>
    </article>
  );
}
