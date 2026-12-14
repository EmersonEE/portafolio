import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { generateDefaultOgImage } from '../utils/og-image';
import { getProjectPhotoCount } from '../utils/projects';

export const GET: APIRoute = async () => {
  const projects = await getCollection('proyectos', ({ data }) => !data.draft);
  const photoCount = projects.reduce((sum, p) => sum + getProjectPhotoCount(p), 0);

  const pngBuffer = await generateDefaultOgImage({
    projectCount: projects.length,
    photoCount,
  });

  return new Response(new Uint8Array(pngBuffer), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
