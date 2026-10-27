import { handleAuth } from "@workos-inc/authkit-nextjs";
import {
  parseAuthState,
  persistUserRole,
} from "@/lib/user-role";

export const GET = handleAuth({
  returnPathname: "/auth/continue",
  onSuccess: async ({ user, state }) => {
    const authState = parseAuthState(state);
    if (authState?.role) {
      await persistUserRole(user.id, authState.role);
    }
  },
});
