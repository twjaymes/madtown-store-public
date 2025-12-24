import { z } from 'zod';

export const NavItemSchema = z.object({
  title: z.string(),
  href: z.string(),
  disabled: z.boolean().optional(),
});
export type NavItem = z.infer<typeof NavItemSchema>;

export const SiteConfigSchema = z.object({
  name: z.string(),
  description: z.string(),
  url: z.string().url(),
  links: z.object({
    twitter: z.string().url(),
    github: z.string().url(),
  }),
  mainNav: z.array(NavItemSchema),
  footerText: z.string(),
  about: z.object({
    title: z.string(),
    content: z.string(),
  }),
  hero: z.object({
    headline: z.string(),
    subheadline: z.string(),
    cta: z.string(),
  }),
  // OG and hero images are handled dynamically and are not part of the stored config.
  ogImage: z.string().optional(),
  heroImage: z.string().optional(),
});
export type SiteConfig = z.infer<typeof SiteConfigSchema> & {
  ogImage: string;
  hero: { image: string };
};


export const ProductSizeSchema = z.enum(['S', 'M', 'L', 'XL']);
export type ProductSize = z.infer<typeof ProductSizeSchema>;

export const ProductColorSchema = z.enum(['White', 'Black']);
export type ProductColor = z.infer<typeof ProductColorSchema>;

export const ProductGraphicSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
});
export type ProductGraphic = z.infer<typeof ProductGraphicSchema>;

export const ProductVariantSchema = z.object({
  sku: z.string(),
  size: ProductSizeSchema,
  color: ProductColorSchema,
  graphic: z.string(),
  imageId: z.string(),
});
export type ProductVariant = z.infer<typeof ProductVariantSchema>;

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  attributes: z.string(),
  featuredImage: z.string(),
  variants: z.array(ProductVariantSchema),
  graphics: z.array(ProductGraphicSchema),
  sizes: z.array(ProductSizeSchema),
  colors: z.array(ProductColorSchema),
});
export type Product = z.infer<typeof ProductSchema>;

export const ProductDataSchema = z.array(ProductSchema);
