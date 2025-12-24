import type { SiteConfig, Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { getStoreConfig as fetchStoreConfigData } from '@/services/config-service';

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

export async function getSiteConfig(): Promise<SiteConfig> {
  const storeConfigData = await fetchStoreConfigData();
  return {
    ...storeConfigData.siteConfig,
    ogImage: findImage('og-image')?.url || '',
    hero: {
      ...storeConfigData.siteConfig.hero,
      image: findImage('hero-image').url,
    }
  };
}

export async function getProductData(): Promise<Product[]> {
  const storeConfigData = await fetchStoreConfigData();
  return storeConfigData.productData.map((product) => ({
    ...product,
    featuredImage: findImage(product.featuredImage)?.url || 'https://picsum.photos/seed/placeholder/600/400',
  }));
}
