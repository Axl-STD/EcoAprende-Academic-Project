import { useState } from "react";
import { ExternalLink, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import infoClimateFallback from "@/assets/info-cambio-climatico-guate.png";
import infoDeforestation from "@/assets/info-deforestacion-guate.jpeg";
import infoRenewable from "@/assets/info-renovables-guate.jpeg";

type Stat = {
  id: string;
  title: string;
  description: string;
  source: string;
  sourceUrl: string;
  category: "climate" | "deforestation" | "renewable";
} & (
  | { kind: "iframe"; embedUrl: string; fallbackImage: string; width: number; height: number }
  | { kind: "image"; image: string }
);

const categoryStyles: Record<string, string> = {
  climate: "bg-climate text-white",
  deforestation: "bg-deforestation text-white",
  renewable: "bg-renewable text-accent-foreground",
};

const categoryLabels: Record<string, string> = {
  climate: "Cambio Climático",
  deforestation: "Deforestación",
  renewable: "Energía Renovable",
};

const stats: Stat[] = [
  {
    id: "s1",
    kind: "iframe",
    title: "Emisiones de CO₂ a nivel mundial",
    description: "Visualización interactiva de las emisiones globales de dióxido de carbono y otros gases de efecto invernadero.",
    source: "Banco Mundial",
    sourceUrl: "https://datos.bancomundial.org/tema/cambio-climatico",
    category: "climate",
    embedUrl: "https://datos.bancomundial.org/share/widget?indicators=EN.GHG.CO2.MT.CE.AR5",
    fallbackImage: infoClimateFallback,
    width: 450,
    height: 300,
  },
  {
    id: "s2",
    kind: "image",
    title: "Aumento de la temperatura global",
    description: "Indicador de la NASA sobre el incremento sostenido de la temperatura promedio del planeta a lo largo de las últimas décadas.",
    source: "NASA — Earth Indicators",
    sourceUrl: "https://science.nasa.gov/earth/explore/earth-indicators/global-temperature/",
    category: "climate",
    image: infoClimateFallback,
  },
  {
    id: "s3",
    kind: "image",
    title: "Pérdida forestal mundial",
    description: "Radiografía de la deforestación global y el impacto sobre los ecosistemas, biodiversidad y el clima del planeta.",
    source: "National Geographic",
    sourceUrl: "https://www.nationalgeographic.com.es/medio-ambiente/radiografia-perdida-bosques-mundo_18183",
    category: "deforestation",
    image: infoDeforestation,
  },
  {
    id: "s4",
    kind: "image",
    title: "Bosques en riesgo: cifras globales",
    description: "Datos clave sobre la pérdida acumulada de cobertura forestal y su correlación con las emisiones de carbono.",
    source: "National Geographic",
    sourceUrl: "https://www.nationalgeographic.com.es/medio-ambiente/radiografia-perdida-bosques-mundo_18183",
    category: "renewable",
    image: infoRenewable,
  },
];

const StatCard = ({ stat, index }: { stat: Stat; index: number }) => {
  const [iframeFailed, setIframeFailed] = useState(false);

  return (
    <article
      className="group bg-card rounded-2xl overflow-hidden shadow-card border border-border/50 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 animate-slide-up opacity-0 flex flex-col"
      style={{ animationDelay: `${index * 0.08}s`, animationFillMode: "forwards" }}
    >
      <div className="relative w-full overflow-hidden bg-muted flex items-center justify-center" style={{ aspectRatio: "16 / 9" }}>
        {stat.kind === "iframe" && !iframeFailed ? (
          <iframe
            src={stat.embedUrl}
            width={stat.width}
            height={stat.height}
            frameBorder="0"
            scrolling="no"
            loading="lazy"
            title={stat.title}
            onError={() => setIframeFailed(true)}
            className="max-w-full max-h-full"
          />
        ) : (
          <img
            src={stat.kind === "iframe" ? stat.fallbackImage : stat.image}
            alt={stat.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <Badge className={`border-0 font-semibold ${categoryStyles[stat.category]}`}>
            {categoryLabels[stat.category]}
          </Badge>
          <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            <BarChart3 className="w-3 h-3" /> Estadística
          </span>
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">{stat.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{stat.description}</p>
        <a
          href={stat.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
        >
          Fuente: {stat.source}
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </article>
  );
};

const StatsSection = () => {
  return (
    <section id="estadisticas" className="py-24 bg-gradient-to-b from-muted/40 to-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
            Estadísticas globales
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-foreground">
            Los datos hablan por el planeta
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Estadísticas verificadas de fuentes oficiales sobre emisiones, temperatura y pérdida forestal a nivel mundial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {stats.map((s, i) => (
            <StatCard key={s.id} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
