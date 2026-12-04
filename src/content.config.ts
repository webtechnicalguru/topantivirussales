import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: z.object({
    id: z.number().optional(),
    name: z.string(),
    sku: z.string().optional(),
    type: z.string().default('simple'),
    description: z.string().default(''),
    shortDescription: z.string().default(''),
    price: z.string(),
    regularPrice: z.string().nullable().default(null),
    salePrice: z.string().nullable().default(null),
    onSale: z.boolean().default(false),
    currency: z.string().default('USD'),
    stockText: z.string().default(''),
    inStock: z.boolean().default(true),
    images: z.array(z.object({
      src: z.string(),
      alt: z.string().default(''),
      width: z.number().nullable().default(null),
      height: z.number().nullable().default(null),
    })).default([]),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    brands: z.array(z.string()).default([]),
    variants: z.array(z.object({
      label: z.string(),
      url: z.string(),
      price: z.string().optional(),
    })).default([]),
  }),
});

export const collections = { products };
