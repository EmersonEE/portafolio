import type { ImageMetadata } from 'astro';
import type { CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'proyectos'>;

export const CATEGORY_LABELS: Record<string, string> = {
  artesanal: 'Artesanal',
  profesional: 'Profesional',
  personal: 'Personal',
  cliente: 'Cliente',
  universitario: 'Universitario',
  prototipo: 'Prototipo',
};

export const FABRICATION_LABELS: Record<string, string> = {
  artesanal: 'Fabricación Artesanal',
  profesional: 'Fabricación Profesional',
  hibrido: 'Fabricación Híbrida',
};

export const STATUS_LABELS: Record<string, string> = {
  completado: 'Completado',
  'en-progreso': 'En Progreso',
  pausado: 'Pausado',
};

export interface KicadViewItem {
  key: string;
  group: 'schematic' | 'pcb' | '3d';
  label: string;
  src: ImageMetadata;
  alt: string;
}

export interface GalleryImageItem {
  src: ImageMetadata;
  alt: string;
  phase: 'diseno' | 'fabricacion' | 'final' | 'pruebas';
}

export function getKicadViews(project: ProjectEntry): KicadViewItem[] {
  const { kicad, title } = project.data;
  if (!kicad) return [];

  const candidates: Array<{
    key: keyof NonNullable<typeof kicad>;
    group: KicadViewItem['group'];
    label: string;
    alt: string;
  }> = [
    {
      key: 'render3d',
      group: '3d',
      label: 'Vista 3D',
      alt: `${title} - Visualización 3D en KiCad`,
    },
    {
      key: 'render3dAlt',
      group: '3d',
      label: 'Vista 3D (Alternativa)',
      alt: `${title} - Visualización 3D alternativa en KiCad`,
    },
    {
      key: 'schematic',
      group: 'schematic',
      label: 'Esquemático',
      alt: `${title} - Diagrama esquemático`,
    },
    {
      key: 'pcbTop',
      group: 'pcb',
      label: 'Capa Superior (F.Cu)',
      alt: `${title} - Capa superior del PCB`,
    },
    {
      key: 'pcbBottom',
      group: 'pcb',
      label: 'Capa Inferior (B.Cu)',
      alt: `${title} - Capa inferior del PCB`,
    },
    {
      key: 'overlay',
      group: 'pcb',
      label: 'Serigrafía / Overlay',
      alt: `${title} - Serigrafía y componentes`,
    },
    {
      key: 'pcbAllLayers',
      group: 'pcb',
      label: 'Todas las Capas',
      alt: `${title} - Vista completa de capas del PCB`,
    },
  ];

  const views: KicadViewItem[] = [];
  for (const item of candidates) {
    const img = kicad[item.key];
    if (img) {
      views.push({
        key: item.key,
        group: item.group,
        label: item.label,
        src: img,
        alt: item.alt,
      });
    }
  }
  return views;
}

export function getRealPhotos(project: ProjectEntry): GalleryImageItem[] {
  const { realPhotos, title } = project.data;
  if (!realPhotos || realPhotos.length === 0) return [];

  return realPhotos.map((entry, idx) => {
    if ('width' in entry) {
      return {
        src: entry,
        alt: `${title} - Fotografía real ${idx + 1}`,
        phase: 'final' as const,
      };
    }
    return {
      src: entry.src,
      alt: entry.alt || `${title} - Fotografía real ${idx + 1}`,
      phase: entry.phase || 'final',
    };
  });
}

export function getGalleryImages(project: ProjectEntry): GalleryImageItem[] {
  const realPhotos = getRealPhotos(project);
  if (realPhotos.length > 0) {
    return realPhotos;
  }
  return project.data.images;
}

export function getFeaturedImage(project: ProjectEntry): ImageMetadata | undefined {
  const { data } = project;
  if (data.featuredImage) return data.featuredImage;
  if (data.kicad?.render3d) return data.kicad.render3d;
  const real = getRealPhotos(project);
  if (real.length > 0) return real[0].src;
  if (data.images.length > 0) return data.images[0].src;
  const kicadViews = getKicadViews(project);
  return kicadViews[0]?.src;
}

export function getProjectPhotoCount(project: ProjectEntry): number {
  const kicadCount = getKicadViews(project).length;
  const realCount = getRealPhotos(project).length;
  if (kicadCount > 0 || realCount > 0) {
    return kicadCount + realCount + project.data.images.length;
  }
  return project.data.images.length;
}
