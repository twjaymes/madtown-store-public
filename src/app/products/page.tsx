import type { Metadata } from 'next';
import { getProductData } from '@/lib/config';
import { ProductSelector } from '@/components/product/ProductSelector';
import { TagSuggester } from '@/components/ai/TagSuggester';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Explore the collection of Liminal Threads graphic tees.',
};

export default async function ProductsPage() {
  const productData = await getProductData();
  const product = productData[0]; // We only have one product

  if (!product) {
    return (
      <div className="container py-12 text-center">
        <p>No products found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl py-12 md:py-20 animate-fade-in">
      <ProductSelector product={product} />
      <TagSuggester
        productDescription={product.description}
        productAttributes={product.attributes}
      />
    </div>
  );
}
