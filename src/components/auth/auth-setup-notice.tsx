import { AlertCircle } from "lucide-react";
import { getAuthConfigStatus } from "@/lib/auth-config";

export function AuthSetupNotice() {
  const status = getAuthConfigStatus();
  if (status.configured) return null;

  return (
    <div
      role="alert"
      className="border-b border-warning/30 bg-warning/10 px-4 py-3 text-sm text-foreground"
    >
      <div className="mx-auto flex max-w-7xl gap-2">
        <AlertCircle className="mt-0.5 size-4 shrink-0" />
        <p>
          {status.message} Student and tutor dashboards still work in local
          preview mode — use Sign in or Open tutor portal on the sign-in page.
        </p>
      </div>
    </div>
  );
}
