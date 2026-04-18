import { Play, Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { categoryLabels, type ContentItem } from "@/data/content";
import { cn } from "@/lib/utils";

const categoryStyles: Record<string, string> = {
  climate: "bg-climate text-white",
  deforestation: "bg-deforestation text-white",
  renewable: "bg-renewable text-accent-foreground",
};

interface Props {
  item: ContentItem;
  index: number;
}

const ContentCard = ({ item, index }: Props) => {
  return (
    <article
      className="group bg-card rounded-2xl overflow-hidden shadow-card border border-border/50 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 animate-slide-up opacity-0"
      style={{ animationDelay: `${index * 0.08}s`, animationFillMode: "forwards" }}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {item.kind === "video" ? (
          <iframe
            src={`https://www.youtube.com/embed/${item.youtubeId}`}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            width={1280}
            height={720}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Badge className={cn("border-0 font-semibold", categoryStyles[item.category])}>
            {categoryLabels[item.category]}
          </Badge>
          <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            {item.kind === "video" ? <><Play className="w-3 h-3" /> Video</> : <><ImageIcon className="w-3 h-3" /> Infografía</>}
          </span>
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">{item.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
      </div>
    </article>
  );
};

export default ContentCard;
