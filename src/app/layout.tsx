import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { AuthSetupNotice } from "@/components/auth/auth-setup-notice";
import { Footer } from "@/components/layout/footer";
import { EcosystemBanner } from "@/components/layout/ecosystem-banner";
import { Header } from "@/components/layout/header";
import { Toaster } from "@/components/ui/sonner";
import { isAuthConfigured } from "@/lib/auth-config";
import {
  getDashboardPathForRole,
  getUserRole,
} from "@/lib/user-role";
import "./globals.css";

// Body text: Inter is highly legible at small sizes and on low-end screens.
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Headings: Plus Jakarta Sans gives a confident, modern brand voice.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Zana Hub | Engineering Learning, Products & Technical Services",
    template: "%s | Zana Hub",
  },
  description:
    "Engineering knowledge, skills, products, and technical services — in one hub. Online courses, hands-on training, automation products, and field installation.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  let initialAuth: React.ComponentProps<typeof AuthKitProvider>["initialAuth"] =
    { user: null };
  let dashboardPath: string | undefined;

  if (isAuthConfigured()) {
    try {
      const auth = await withAuth();
      const { accessToken, ...rest } = auth;
      void accessToken;
      initialAuth = rest;
      if (auth.user) {
        const role = await getUserRole(auth.user);
        dashboardPath = getDashboardPathForRole(role);
      }
    } catch {
      // Proxy/middleware may be unavailable during misconfiguration.
    }
  }

  return (
    <html
      lang="en"
      // Smooth anchor scrolling, but instant jumps on route changes
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AuthKitProvider initialAuth={initialAuth}>
          <AuthSetupNotice />
          <Header dashboardPath={dashboardPath} />
          <EcosystemBanner />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster position="top-center" richColors closeButton />
        </AuthKitProvider>
      </body>
    </html>
  );
}
