export default function StaticPagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto max-w-4xl py-12 md:py-20 animate-fade-in">
      <div className="prose dark:prose-invert lg:prose-lg">
        {children}
      </div>
    </div>
  );
}
