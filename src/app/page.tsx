import Link from 'next/link';
import Image from 'next/image';
import { getSiteConfig, getProductData } from '@/lib/config';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  const siteConfig = await getSiteConfig();
  const productData = await getProductData();

  const featuredProducts = productData.slice(0, 3).map((p, i) => {
    const image = PlaceHolderImages.find((img) => img.id === `featured-${i + 1}`);
    return {
      ...p,
      featuredImage: image?.imageUrl || p.featuredImage,
      imageHint: image?.imageHint || 'product photo',
    };
  });

  return (
    <div className="flex flex-col gap-12 md:gap-24">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 lg:py-48 animate-fade-in">
        <div className="absolute inset-0">
          <Image
            src={siteConfig.hero.image}
            alt="Hero background"
            fill
            className="object-cover opacity-20"
            priority
            data-ai-hint="background image"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        <div className="container relative z-10 mx-auto text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            {siteConfig.hero.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {siteConfig.hero.subheadline}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/products">
                {siteConfig.hero.cta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Collection
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Handpicked designs from our latest release.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <Link href="/products" key={product.id}>
              <Card className="group overflow-hidden rounded-lg shadow-sm transition-all hover:shadow-lg">
                <CardHeader className="p-0">
                  <div className="aspect-square w-full overflow-hidden">
                    <Image
                      src={product.featuredImage}
                      alt={product.name}
                      width={600}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={product.imageHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl font-semibold">{product.name}</CardTitle>
                  <p className="mt-2 text-primary/90 font-medium">${product.price.toFixed(2)}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="outline">
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
