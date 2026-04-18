import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Quiz } from "@/data/quizzes";

interface Props {
  quiz: Quiz | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QuizModal = ({ quiz, open, onOpenChange }: Props) => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!quiz) return null;

  const total = quiz.questions.length;
  const q = quiz.questions[current];
  const progress = ((current + (selected !== null ? 1 : 0)) / total) * 100;

  const reset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= total) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const handleClose = (o: boolean) => {
    if (!o) setTimeout(reset, 200);
    onOpenChange(o);
  };

  const percentage = Math.round((score / total) * 100);
  const message =
    percentage >= 80 ? "¡Excelente! Eres un defensor del planeta 🌍" :
    percentage >= 50 ? "¡Buen trabajo! Sigue aprendiendo 🌱" :
    "Hay mucho por descubrir, ¡inténtalo de nuevo! 💪";

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {!finished ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">{quiz.title}</DialogTitle>
              <DialogDescription>
                Pregunta {current + 1} de {total}
              </DialogDescription>
            </DialogHeader>

            <Progress value={progress} className="h-2" />

            <div className="py-4 animate-fade-in" key={current}>
              <h3 className="text-lg font-bold mb-5 leading-snug">{q.question}</h3>

              <div className="space-y-3">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.correctIndex;
                  const isSelected = i === selected;
                  const showResult = selected !== null;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      disabled={showResult}
                      className={cn(
                        "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 font-medium",
                        !showResult && "border-border hover:border-primary hover:bg-primary/5",
                        showResult && isCorrect && "border-success bg-success/10 text-success",
                        showResult && isSelected && !isCorrect && "border-destructive bg-destructive/10 text-destructive",
                        showResult && !isSelected && !isCorrect && "border-border opacity-60",
                      )}
                    >
                      <span className="flex-1">{opt}</span>
                      {showResult && isCorrect && <CheckCircle2 className="w-5 h-5" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5" />}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="mt-5 p-4 rounded-xl bg-muted/60 border border-border animate-fade-in">
                  <p className="text-sm leading-relaxed">
                    <strong className="text-primary">Explicación: </strong>
                    {q.explanation}
                  </p>
                  <Button onClick={handleNext} className="mt-4 w-full sm:w-auto">
                    {current + 1 >= total ? "Ver resultado" : "Siguiente pregunta"}
                  </Button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="py-6 text-center animate-scale-in">
            <div className="w-20 h-20 mx-auto rounded-full gradient-nature flex items-center justify-center shadow-glow mb-4">
              <Trophy className="w-10 h-10 text-primary-foreground" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-3xl text-center">¡Quiz completado!</DialogTitle>
              <DialogDescription className="text-center text-base mt-2">
                {message}
              </DialogDescription>
            </DialogHeader>

            <div className="my-6">
              <p className="text-5xl font-bold text-primary mb-2">
                {score} / {total}
              </p>
              <p className="text-muted-foreground">{percentage}% de respuestas correctas</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={reset} variant="outline">
                <RotateCcw className="w-4 h-4" />
                Reintentar
              </Button>
              <Button onClick={() => handleClose(false)}>Cerrar</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuizModal;
