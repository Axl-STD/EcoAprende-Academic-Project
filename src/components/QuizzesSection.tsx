import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Cloud, Trees, Sun, Brain } from "lucide-react";
import { quizzes, type Quiz } from "@/data/quizzes";
import QuizModal from "./QuizModal";
import { cn } from "@/lib/utils";

const icons = {
  climate: Cloud,
  deforestation: Trees,
  renewable: Sun,
};

const colors = {
  climate: "from-climate to-secondary",
  deforestation: "from-deforestation to-primary",
  renewable: "from-renewable to-accent",
};

const QuizzesSection = () => {
  const [active, setActive] = useState<Quiz | null>(null);
  const [open, setOpen] = useState(false);

  const start = (q: Quiz) => {
    setActive(q);
    setOpen(true);
  };

  return (
    <section id="quizzes" className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent-foreground text-sm font-bold mb-4">
            <Brain className="w-4 h-4" />
            Pon a prueba tus conocimientos
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-foreground">
            Aprende jugando con nuestros quizzes
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Reforzar lo aprendido es clave. Elige un tema y descubre cuánto sabes sobre el
            cuidado del medio ambiente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {quizzes.map((q, i) => {
            const Icon = icons[q.id];
            return (
              <article
                key={q.id}
                className="group relative bg-card rounded-2xl p-6 shadow-card border border-border/50 hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col animate-slide-up opacity-0"
                style={{ animationDelay: `${i * 0.12}s`, animationFillMode: "forwards" }}
              >
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-soft group-hover:scale-110 transition-transform",
                    colors[q.id],
                  )}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{q.title}</h3>
                <p className="text-sm text-muted-foreground mb-5 flex-1 leading-relaxed">
                  {q.description}
                </p>
                <div className="flex items-center justify-between mb-4 text-xs font-semibold text-muted-foreground">
                  <span>{q.questions.length} preguntas</span>
                  <span>~3 min</span>
                </div>
                <Button onClick={() => start(q)} className="w-full" size="lg">
                  Iniciar quiz
                </Button>
              </article>
            );
          })}
        </div>
      </div>

      <QuizModal quiz={active} open={open} onOpenChange={setOpen} />
    </section>
  );
};

export default QuizzesSection;
