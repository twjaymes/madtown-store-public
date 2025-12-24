import type { SiteConfig, Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return {
      url: 'https://picsum.photos/seed/placeholder/600/400',
      hint: 'placeholder image',
    };
  }
  return { url: image.imageUrl, hint: image.imageHint };
};

export const siteConfig: SiteConfig = {
  name: 'Liminal Threads',
  description: 'A simple online store for a t-shirt seller with a liminal, modern design.',
  url: 'https://liminalthreads.example.com',
  ogImage: findImage('og-image')?.url || '',
  links: {
    twitter: 'https://twitter.com/example',
    github: 'https://github.com/example/liminal-threads',
  },
  mainNav: [
    { title: 'Home', href: '/' },
    { title: 'Products', href: '/products' },
    { title: 'About', href: '/about' },
    { title: 'Blog', href: '/blog' },
  ],
  footerText: `© ${new Date().getFullYear()} Liminal Threads. All rights reserved.`,
  about: {
    title: 'About Liminal Threads',
    content:
      'We exist in the space between. Our designs are born from the transition, the threshold, the liminal. Liminal Threads offers high-quality, 100% cotton tees that serve as a canvas for thought-provoking art. We believe in minimalist aesthetics, modern design, and clothing that makes a quiet statement. Each piece is crafted with care, designed to be a comfortable and meaningful part of your wardrobe.',
  },
  hero: {
    headline: 'Wear the In-Between',
    subheadline: 'Discover our collection of minimalist tees inspired by liminal spaces.',
    cta: 'Explore the Collection',
    image: findImage('hero-image').url,
  },
};

export const productData: Product[] = [
  {
    id: 'liminal-graphic-tee',
    name: 'Liminal Graphic Tee',
    description:
      'Experience ultimate comfort and style with our 100% premium cotton graphic tee. Featuring a relaxed fit and a high-quality print, this shirt is designed for everyday wear. Choose your perfect combination of color, size, and graphic to make a statement that is uniquely yours.',
    price: 29.99,
    attributes: 't-shirt, cotton, minimalist, graphic tee',
    featuredImage: findImage('featured-1').url,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Black'],
    graphics: [
      { id: 'g1', name: 'Abstract', description: 'A fluid, abstract design representing change.' },
      { id: 'g2', name: 'Geometric', description: 'A sharp, geometric pattern exploring structure.' },
    ],
    variants: [
      { sku: 'LT-WHT-S-G1', size: 'S', color: 'White', graphic: 'g1', imageId: 't-shirt-white-abstract' },
      { sku: 'LT-WHT-M-G1', size: 'M', color: 'White', graphic: 'g1', imageId: 't-shirt-white-abstract' },
      { sku: 'LT-WHT-L-G1', size: 'L', color: 'White', graphic: 'g1', imageId: 't-shirt-white-abstract' },
      { sku: 'LT-WHT-XL-G1', size: 'XL', color: 'White', graphic: 'g1', imageId: 't-shirt-white-abstract' },
      { sku: 'LT-BLK-S-G1', size: 'S', color: 'Black', graphic: 'g1', imageId: 't-shirt-black-abstract' },
      { sku: 'LT-BLK-M-G1', size: 'M', color: 'Black', graphic: 'g1', imageId: 't-shirt-black-abstract' },
      { sku: 'LT-BLK-L-G1', size: 'L', color: 'Black', graphic: 'g1', imageId: 't-shirt-black-abstract' },
      { sku: 'LT-BLK-XL-G1', size: 'XL', color: 'Black', graphic: 'g1', imageId: 't-shirt-black-abstract' },
      { sku: 'LT-WHT-S-G2', size: 'S', color: 'White', graphic: 'g2', imageId: 't-shirt-white-geometric' },
      { sku: 'LT-WHT-M-G2', size: 'M', color: 'White', graphic: 'g2', imageId: 't-shirt-white-geometric' },
      { sku: 'LT-WHT-L-G2', size: 'L', color: 'White', graphic: 'g2', imageId: 't-shirt-white-geometric' },
      { sku: 'LT-WHT-XL-G2', size: 'XL', color: 'White', graphic: 'g2', imageId: 't-shirt-white-geometric' },
      { sku: 'LT-BLK-S-G2', size: 'S', color: 'Black', graphic: 'g2', imageId: 't-shirt-black-geometric' },
      { sku: 'LT-BLK-M-G2', size: 'M', color: 'Black', graphic: 'g2', imageId: 't-shirt-black-geometric' },
      { sku: 'LT-BLK-L-G2', size: 'L', color: 'Black', graphic: 'g2', imageId: 't-shirt-black-geometric' },
      { sku: 'LT-BLK-XL-G2', size: 'XL', color: 'Black', graphic: 'g2', imageId: 't-shirt-black-geometric' },
    ],
  },
];
