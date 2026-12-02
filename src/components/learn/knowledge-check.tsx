"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Brain, Check, RotateCcw, Trophy, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { QuizQuestion } from "@/data/lesson-quizzes";
import { recordQuiz } from "@/lib/learning-progress";
import { useLearningProgress } from "@/lib/use-learning-progress";
import { cn } from "@/lib/utils";

type KnowledgeCheckProps = {
  lessonId: string;
  questions: QuizQuestion[];
};

export function KnowledgeCheck({ lessonId, questions }: KnowledgeCheckProps) {
  const { progress, update } = useLearningProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const answered = selected !== null;
  const best = progress.quizScores[lessonId]?.best;

  function choose(option: number) {
    if (answered) return;
    setSelected(option);
    if (option === question.answer) setCorrectCount((count) => count + 1);
  }

  function next() {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    let gained = 0;
    update((current) => {
      const result = recordQuiz(current, lessonId, correctCount, questions.length);
      gained = result.xpGained;
      return result.progress;
    });
    setFinished(true);
    if (gained > 0) {
      toast.success(`+${gained} XP`, {
        description:
          correctCount === questions.length
            ? "Perfect score — flawless circuit!"
            : "Knowledge check complete.",
      });
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  }

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card">
      <header className="flex items-center justify-between gap-3 border-b border-border bg-muted/50 px-5 py-3">
        <div className="flex items-center gap-2">
          <Brain className="size-4 text-brand-primary" />
          <h2 className="font-sans text-sm font-semibold tracking-tight">
            Knowledge check
          </h2>
        </div>
        {!finished && (
          <div className="flex items-center gap-1.5" aria-label={`Question ${index + 1} of ${questions.length}`}>
            {questions.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 w-6 rounded-full transition-colors",
                  i < index
                    ? "bg-brand-primary"
                    : i === index
                      ? "bg-brand-secondary"
                      : "bg-border",
                )}
              />
            ))}
          </div>
        )}
      </header>

      <div className="p-5">
        <AnimatePresence mode="wait">
          {finished ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative flex flex-col items-center py-4 text-center"
            >
              {correctCount === questions.length && <Burst />}
              <Trophy
                className={cn(
                  "size-10",
                  correctCount === questions.length
                    ? "text-brand-neon-deep"
                    : "text-muted-foreground",
                )}
              />
              <p className="mt-3 font-heading text-3xl font-bold text-brand-primary">
                {correctCount} / {questions.length}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {correctCount === questions.length
                  ? "Spot on. You're ready for the field."
                  : "Good effort — review the explanations and try again."}
              </p>
              {best !== undefined && (
                <p className="mt-2 text-caption text-muted-foreground">
                  Best score: {best} / {questions.length}
                </p>
              )}
              <Button variant="outline" className="mt-5" onClick={restart}>
                <RotateCcw className="size-4" />
                Retake
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <p className="font-medium leading-snug">{question.question}</p>
              <ul className="mt-4 space-y-2">
                {question.options.map((option, i) => {
                  const isAnswer = i === question.answer;
                  const isPicked = i === selected;
                  return (
                    <li key={option}>
                      <button
                        type="button"
                        onClick={() => choose(i)}
                        disabled={answered}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-md border px-4 py-3 text-left text-sm transition-all",
                          !answered &&
                            "hover:-translate-y-px hover:border-brand-primary/40 hover:bg-accent",
                          answered && isAnswer &&
                            "border-brand-primary bg-brand-primary/10 font-medium",
                          answered && isPicked && !isAnswer &&
                            "border-destructive/60 bg-destructive/10",
                          answered && !isAnswer && !isPicked && "opacity-60",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs",
                            answered && isAnswer && "border-brand-primary bg-brand-primary text-white",
                            answered && isPicked && !isAnswer && "border-destructive bg-destructive text-white",
                          )}
                        >
                          {answered && isAnswer ? (
                            <Check className="size-3.5" />
                          ) : answered && isPicked ? (
                            <X className="size-3.5" />
                          ) : (
                            String.fromCharCode(65 + i)
                          )}
                        </span>
                        {option}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
                >
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span
                      className={cn(
                        "font-semibold",
                        selected === question.answer
                          ? "text-brand-primary"
                          : "text-destructive",
                      )}
                    >
                      {selected === question.answer ? "Correct. " : "Not quite. "}
                    </span>
                    {question.explanation}
                  </p>
                  <Button className="btn-primary shrink-0" onClick={next}>
                    {index < questions.length - 1 ? "Next question" : "See results"}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

const burstColors = ["var(--brand-neon)", "var(--brand-primary)", "var(--brand-warm)"];

function Burst() {
  return (
    <div aria-hidden className="pointer-events-none absolute top-8 left-1/2">
      {Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="absolute size-1.5 rounded-full"
            style={{ background: burstColors[i % burstColors.length] }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * 70,
              y: Math.sin(angle) * 50,
              opacity: 0,
            }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
