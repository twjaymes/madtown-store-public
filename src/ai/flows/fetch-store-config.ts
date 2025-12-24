'use server';

/**
 * @fileOverview A flow to fetch and validate the store configuration.
 *
 * - fetchStoreConfig - Fetches, validates, and returns the store configuration.
 */

import { ai } from '@/ai/genkit';
import { SiteConfigSchema, ProductDataSchema } from '@/lib/types';
import { promises as fs } from 'fs';
import path from 'path';
import { z } from 'zod';

const StoreConfigSchema = z.object({
  siteConfig: SiteConfigSchema,
  productData: ProductDataSchema,
});
export type StoreConfig = z.infer<typeof StoreConfigSchema>;

export async function fetchStoreConfig(): Promise<StoreConfig> {
  return fetchStoreConfigFlow();
}

const fetchStoreConfigFlow = ai.defineFlow(
  {
    name: 'fetchStoreConfigFlow',
    outputSchema: StoreConfigSchema,
  },
  async () => {
    // In a real application, this would fetch from a service like Google Cloud Storage.
    // For this example, we'll read from a local JSON file.
    const configPath = path.join(process.cwd(), 'src', 'lib', 'store-config.json');
    const fileContent = await fs.readFile(configPath, 'utf-8');
    const configData = JSON.parse(fileContent);

    // Validate the configuration against the schemas
    const validatedConfig = StoreConfigSchema.parse(configData);

    return validatedConfig;
  }
);
