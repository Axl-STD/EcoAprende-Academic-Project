import infoClimate from "@/assets/info-cambio-climatico-guate.png";
import infoDeforestation from "@/assets/info-deforestacion-guate.jpeg";
import infoRenewable from "@/assets/info-renovables-guate.jpeg";
import infoRecycle from "@/assets/info-recycle.jpg";
import videoParadoja from "@/assets/videos/paradoja-climatica.mp4";
import videoDeforestacion from "@/assets/videos/deforestacion.mp4";
import videoRenovable from "@/assets/videos/energia-renovable.mp4";

export type Category = "climate" | "deforestation" | "renewable";

export const categoryLabels: Record<Category, string> = {
  climate: "Cambio Climático",
  deforestation: "Deforestación",
  renewable: "Energía Renovable",
};

export type ContentItem =
  | { kind: "video"; id: string; title: string; description: string; category: Category; src: string }
  | { kind: "infographic"; id: string; title: string; description: string; category: Category; image: string };

export const contentItems: ContentItem[] = [
  { kind: "video", id: "v1", title: "La paradoja climática", description: "Una mirada a la contradicción entre el desarrollo humano y el equilibrio del planeta.", category: "climate", src: videoParadoja },
  { kind: "infographic", id: "i1", title: "Cambio Climático: el impacto desproporcionado en Guatemala", description: "Aunque emite menos del 0.1% de los GEI globales, Guatemala enfrenta sequías, calor extremo y riesgo agrícola.", category: "climate", image: infoClimate },
  { kind: "video", id: "v2", title: "Deforestación: la pérdida de los bosques", description: "Cómo la tala y la expansión agrícola están transformando los ecosistemas forestales.", category: "deforestation", src: videoDeforestacion },
  { kind: "infographic", id: "i2", title: "Deforestación 2026: una alerta roja para Guatemala y el mundo", description: "1.9 millones de hectáreas perdidas y solo el 38% del territorio conserva bosque.", category: "deforestation", image: infoDeforestation },
  { kind: "video", id: "v3", title: "Energías renovables en acción", description: "Cómo las fuentes limpias están redefiniendo el futuro energético del planeta.", category: "renewable", src: videoRenovable },
  { kind: "infographic", id: "i3", title: "Guatemala: potencia en energías renovables y el camino al 2040", description: "62.3% de generación renovable y meta de +1000 MW limpios para 2040.", category: "renewable", image: infoRenewable },
  { kind: "video", id: "v4", title: "Pequeñas acciones, gran impacto", description: "Hábitos cotidianos para reducir tu huella ecológica.", category: "climate", src: videoParadoja },
  { kind: "infographic", id: "i4", title: "Cultura sostenible", description: "Reciclar, reusar y reducir: el ciclo de la sostenibilidad.", category: "renewable", image: infoRecycle },
];
