import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
};

export default function BlogPage() {
  return (
    <article>
      <h1 className="font-headline text-4xl font-bold mb-8">Liminal Writings</h1>
      <p className="text-lg text-muted-foreground">
        Thoughts from the threshold. New articles coming soon.
      </p>
    </article>
  );
}
