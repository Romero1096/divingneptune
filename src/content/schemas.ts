import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "headline": z.string(),
        "headlineAccent": z.string(),
        "subheadline": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string()
      }),
      "services": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "description": z.string(),
        "slug": z.string()
      })),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "serviceAreas": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "lakes": z.array(z.object({
          "id": z.string(),
          "name": z.string()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "buttonLabel": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;