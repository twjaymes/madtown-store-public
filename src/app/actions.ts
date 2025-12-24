'use server';

import { suggestProductTags } from '@/ai/flows/suggest-product-tags';
import { getProductData } from '@/lib/config';
import type { ProductVariant } from '@/lib/types';
import { z } from 'zod';
import Stripe from 'stripe';

const suggestTagsSchema = z.object({
  description: z.string(),
  attributes: z.string(),
});

export async function getSuggestedTags(prevState: any, formData: FormData) {
  const validatedFields = suggestTagsSchema.safeParse({
    description: formData.get('description'),
    attributes: formData.get('attributes'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      tags: [],
    };
  }

  try {
    const result = await suggestProductTags(validatedFields.data);
    return {
      message: 'success',
      tags: result.tags,
    };
  } catch (error) {
    console.error('Error suggesting product tags:', error);
    return {
      message: 'An error occurred while suggesting tags.',
      tags: [],
    };
  }
}

const checkoutSchema = z.object({
  productId: z.string(),
  variantSku: z.string(),
});

export async function createCheckoutSession(prevState: any, formData: FormData) {
  const validatedFields = checkoutSchema.safeParse({
    productId: formData.get('productId'),
    variantSku: formData.get('variantSku'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      sessionId: null,
    };
  }

  const { productId, variantSku } = validatedFields.data;
  
  const productData = await getProductData();
  const product = productData.find((p) => p.id === productId);
  const variant = product?.variants.find((v) => v.sku === variantSku);

  if (!product || !variant) {
    return {
      message: 'Product not found.',
      sessionId: null,
    };
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:9002';

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${product.name} - ${variant.color} ${variant.size}`,
              images: [], // You can add image URLs here
            },
            unit_amount: product.price * 100,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${baseUrl}/success`,
      cancel_url: `${baseUrl}/failure`,
    });

    return {
      message: 'success',
      sessionId: session.id,
    };
  } catch (error) {
    console.error('Error creating Stripe Checkout session:', error);
    return {
      message: 'An error occurred during checkout.',
      sessionId: null,
    };
  }
}
