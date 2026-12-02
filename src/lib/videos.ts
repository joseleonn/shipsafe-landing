/**
 * Videos de proceso publicados en YouTube (02/12/2026). Se muestran arriba de
 * los artículos del tema, con el dato estructurado VideoObject para que Google
 * pueda mostrar el video en los resultados de esa página.
 * Textos de cada video: claude/youtube-videos-proceso-2026-12-02.md.
 * Al subir uno nuevo: agregarlo a VIDEOS y asignarlo en VIDEO_POR_SLUG.
 */
export interface VideoProceso {
  youtubeId: string;
  titulo: string;
  descripcion: string;
  /** Duración ISO 8601. */
  duracion: string;
  subido: string;
  /** Miniatura propia en /public (la misma del video de la web). */
  poster: string;
}

export const VIDEOS: Record<string, VideoProceso> = {
  ats: {
    youtubeId: "9IYV2lBP7WI",
    titulo: "Cómo hacer un ATS (análisis de trabajo seguro) en el celular, con firmas y PDF",
    descripcion:
      "Los datos de la tarea, los operarios, cada paso con sus riesgos, controles y EPP, la revisión con inteligencia artificial (la decisión es del profesional), las firmas y el PDF.",
    duracion: "PT55S",
    subido: "2026-12-02",
    poster: "/video/proceso-ats.jpg",
  },
  epp: {
    youtubeId: "jf0_PDDdgNQ",
    titulo: "Registro de entrega de EPP con firma digital del trabajador",
    descripcion:
      "Se registra la entrega y el trabajador la firma en el momento o a distancia, confirma con su documento, revisa lo que recibió y firma con el dedo. Queda la constancia en PDF.",
    duracion: "PT44S",
    subido: "2026-12-02",
    poster: "/video/proceso-epp.jpg",
  },
  permisos: {
    youtubeId: "nLukNpFPX-E",
    titulo: "Permiso de trabajo digital: altura, trabajo en caliente y espacio confinado, con firmas",
    descripcion:
      "El tipo de trabajo, la tarea, quién la hace y con qué, el checklist del área, la revisión con inteligencia artificial (la decisión es del profesional), las firmas electrónicas, la aprobación y el PDF.",
    duracion: "PT1M",
    subido: "2026-12-02",
    poster: "/video/proceso-permisos.jpg",
  },
};

/** Qué video va en cada página (slug del blog o de una página propia). */
export const VIDEO_POR_SLUG: Record<string, keyof typeof VIDEOS> = {
  "ats-analisis-de-trabajo-seguro-argentina": "ats",
  "ats-analisis-de-trabajo-seguro-peru": "ats",
  "ats-analisis-de-trabajo-seguro-colombia": "ats",
  "ast-analisis-de-seguridad-en-el-trabajo-mexico": "ats",
  "ast-analisis-seguro-de-trabajo-chile": "ats",
  "permiso-de-trabajo-formato-tipos-y-normativa": "permisos",
  "matriz-de-epp-plantilla-excel": "epp",
  "constancia-entrega-epp-res-srt-299-11": "epp",
};
