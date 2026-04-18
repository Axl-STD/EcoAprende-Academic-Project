import infoClimate from "@/assets/info-climate.jpg";
import infoDeforestation from "@/assets/info-deforestation.jpg";
import infoRenewable from "@/assets/info-renewable.jpg";
import infoRecycle from "@/assets/info-recycle.jpg";

export type Category = "climate" | "deforestation" | "renewable";

export const categoryLabels: Record<Category, string> = {
  climate: "Cambio Climático",
  deforestation: "Deforestación",
  renewable: "Energía Renovable",
};

export type ContentItem =
  | { kind: "video"; id: string; title: string; description: string; category: Category; youtubeId: string }
  | { kind: "infographic"; id: string; title: string; description: string; category: Category; image: string };

export const contentItems: ContentItem[] = [
  { kind: "video", id: "v1", title: "¿Qué es el cambio climático?", description: "Una explicación clara sobre las causas y efectos del calentamiento global.", category: "climate", youtubeId: "G4H1N_yXBiA" },
  { kind: "infographic", id: "i1", title: "El planeta en cifras", description: "Datos clave sobre el aumento de la temperatura global y sus consecuencias.", category: "climate", image: infoClimate },
  { kind: "video", id: "v2", title: "Deforestación: la pérdida de los pulmones del planeta", description: "Descubre cómo la tala afecta los ecosistemas y al clima mundial.", category: "deforestation", youtubeId: "Ic-J6hcSKa8" },
  { kind: "infographic", id: "i2", title: "Bosques en peligro", description: "Visualiza el impacto de la deforestación y la importancia de conservar.", category: "deforestation", image: infoDeforestation },
  { kind: "video", id: "v3", title: "Energías renovables explicadas", description: "Solar, eólica, hidráulica: el futuro energético del planeta.", category: "renewable", youtubeId: "1kUE0BZtTRc" },
  { kind: "infographic", id: "i3", title: "El sol y el viento como aliados", description: "Cómo funcionan las energías limpias y por qué son fundamentales.", category: "renewable", image: infoRenewable },
  { kind: "video", id: "v4", title: "Pequeñas acciones, gran impacto", description: "Hábitos cotidianos para reducir tu huella ecológica.", category: "climate", youtubeId: "yiw6_JakZFc" },
  { kind: "infographic", id: "i4", title: "Cultura sostenible", description: "Reciclar, reusar y reducir: el ciclo de la sostenibilidad.", category: "renewable", image: infoRecycle },
];
