import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-nature.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <img
        src={heroImg}
        alt="Paisaje natural con bosque y montañas"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1024}
      />
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

      <div className="container relative z-10 text-center py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/20 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground text-sm font-semibold mb-6 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          Plataforma de Educación Ambiental
        </div>

        <h1
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 drop-shadow-lg animate-slide-up"
          style={{ animationDelay: "0.1s", opacity: 0 }}
        >
          Aprende a cuidar <br />
          <span className="text-primary-glow">nuestro planeta</span>
        </h1>

        <p
          className="max-w-2xl mx-auto text-lg sm:text-xl text-primary-foreground/95 mb-10 leading-relaxed drop-shadow animate-slide-up"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          Descubre de forma interactiva los temas más importantes sobre{" "}
          <strong>cambio climático</strong>, <strong>deforestación</strong> y{" "}
          <strong>energía renovable</strong>. Videos, infografías y quizzes para todas las edades.
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-4 animate-slide-up"
          style={{ animationDelay: "0.5s", opacity: 0 }}
        >
          <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-glow font-bold text-base h-12 px-8">
            <a href="#contenido">
              Explorar contenido
              <ArrowDown className="w-4 h-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-transparent border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground font-bold text-base h-12 px-8">
            <a href="#quizzes">Probar quizzes</a>
          </Button>
        </div>
      </div>

      <a
        href="#contenido"
        aria-label="Bajar"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground animate-float"
      >
        <div className="w-10 h-10 rounded-full border-2 border-primary-foreground/60 flex items-center justify-center">
          <ArrowDown className="w-5 h-5" />
        </div>
      </a>
    </section>
  );
};

export default Hero;
