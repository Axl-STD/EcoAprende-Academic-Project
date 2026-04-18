import { contentItems } from "@/data/content";
import ContentCard from "./ContentCard";

const ContentSection = () => {
  return (
    <section id="contenido" className="py-24 bg-gradient-to-b from-background to-muted/40">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
            Contenido educativo
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-foreground">
            Aprende viendo y descubriendo
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Mezclamos <strong>videos dinámicos</strong> con <strong>infografías visuales</strong> para
            que comprendas mejor cada tema ambiental.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {contentItems.map((item, i) => (
            <ContentCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
