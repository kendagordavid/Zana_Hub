import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = { label: string; description?: string };

export function Stepper({
  steps,
  currentStep,
}: {
  steps: Step[];
  currentStep: number;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isComplete = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <div key={step.label} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                    isComplete && "border-brand-neon bg-brand-neon text-brand-navy",
                    isCurrent && "border-brand-amber bg-brand-navy text-brand-amber",
                    !isComplete && !isCurrent && "border-border bg-muted text-muted-foreground",
                  )}
                >
                  {isComplete ? <Check className="size-5" /> : stepNumber}
                </div>
                <p
                  className={cn(
                    "mt-2 hidden text-center text-xs font-medium sm:block",
                    isCurrent ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {step.label}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-0.5 flex-1",
                    stepNumber < currentStep ? "bg-brand-neon-deep" : "bg-border",
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
