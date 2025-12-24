'use server';

/**
 * @fileOverview A product tag suggestion AI agent.
 *
 * - suggestProductTags - A function that suggests relevant tags for a product.
 * - SuggestProductTagsInput - The input type for the suggestProductTags function.
 * - SuggestProductTagsOutput - The return type for the suggestProductTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductTagsInputSchema = z.object({
  description: z.string().describe('The description of the product.'),
  attributes: z.string().describe('The attributes of the product (e.g., size, color, graphic).'),
});
export type SuggestProductTagsInput = z.infer<typeof SuggestProductTagsInputSchema>;

const SuggestProductTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of suggested tags for the product.'),
});
export type SuggestProductTagsOutput = z.infer<typeof SuggestProductTagsOutputSchema>;

export async function suggestProductTags(input: SuggestProductTagsInput): Promise<SuggestProductTagsOutput> {
  return suggestProductTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProductTagsPrompt',
  input: {schema: SuggestProductTagsInputSchema},
  output: {schema: SuggestProductTagsOutputSchema},
  prompt: `You are an expert in generating relevant tags for products to improve discoverability and search rankings.

  Based on the product description and attributes, suggest a list of tags that would be helpful for customers to find this product.

  Description: {{{description}}}
  Attributes: {{{attributes}}}

  Return only an array of strings.
  `,
});

const suggestProductTagsFlow = ai.defineFlow(
  {
    name: 'suggestProductTagsFlow',
    inputSchema: SuggestProductTagsInputSchema,
    outputSchema: SuggestProductTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
