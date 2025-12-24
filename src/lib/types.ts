export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
};

export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
  };
  mainNav: NavItem[];
  footerText: string;
  about: {
    title: string;
    content: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
    image: string;
  };
};

export type ProductSize = 'S' | 'M' | 'L' | 'XL';
export type ProductColor = 'White' | 'Black';

export type ProductGraphic = {
  id: string;
  name: string;
  description: string;
};

export type ProductVariant = {
  sku: string;
  size: ProductSize;
  color: ProductColor;
  graphic: ProductGraphic['id'];
  imageId: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  attributes: string;
  featuredImage: string;
  variants: ProductVariant[];
  graphics: ProductGraphic[];
  sizes: ProductSize[];
  colors: ProductColor[];
};
