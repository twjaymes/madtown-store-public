'use server';

import { suggestProductTags } from '@/ai/flows/suggest-product-tags';
import { z } from 'zod';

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
