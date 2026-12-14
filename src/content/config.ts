import { defineCollection, z } from 'astro:content';

const proyectoCollection = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z
        .union([z.string(), z.date()])
        .transform((val) =>
          val instanceof Date ? val.toISOString().split('T')[0] : val
        ),
      category: z.enum([
        'artesanal',
        'profesional',
        'personal',
        'cliente',
        'universitario',
        'prototipo',
      ]),
      fabrication: z.enum(['artesanal', 'profesional', 'hibrido']).optional(),
      status: z.enum(['completado', 'en-progreso', 'pausado']),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      client: z.string().optional(),
      kicad_path: z.string().optional(),
      featuredImage: image().optional(),
      specifications: z.object({
        layers: z.number(),
        type: z.string(),
        software: z.string(),
        microcontroller: z.string().optional(),
        dimensions: z.string().optional(),
        finish: z.string().optional(),
        thickness: z.string().optional(),
      }),
      technologies: z.array(z.string()),
      tags: z.array(z.string()),
      kicad: z
        .object({
          schematic: image().optional(),
          pcbTop: image().optional(),
          pcbBottom: image().optional(),
          pcbAllLayers: image().optional(),
          overlay: image().optional(),
          render3d: image().optional(),
          render3dAlt: image().optional(),
        })
        .optional(),
      realPhotos: z
        .array(
          z.union([
            image(),
            z.object({
              src: image(),
              alt: z.string().optional(),
              phase: z
                .enum(['fabricacion', 'pruebas', 'final'])
                .default('final'),
            }),
          ])
        )
        .optional(),
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            phase: z.enum(['diseno', 'fabricacion', 'final', 'pruebas']),
          })
        )
        .default([]),
      challenges: z.string().optional(),
      solutions: z.string().optional(),
      timeframe: z.string().optional(),
      objective: z.string().optional(),
      links: z
        .object({
          repository: z.string().url().optional(),
          schematicPdf: z.string().url().optional(),
          gerbers: z.string().url().optional(),
          video: z.string().url().optional(),
        })
        .optional(),
      beforeAfter: z
        .object({
          before: image(),
          after: image(),
          beforeLabel: z.string().optional(),
          afterLabel: z.string().optional(),
          label: z.string().optional(),
        })
        .optional(),
    }),
});

export const collections = {
  proyectos: proyectoCollection,
};
