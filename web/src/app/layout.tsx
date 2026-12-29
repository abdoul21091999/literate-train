import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Force a fresh Vercel build so NEXT_PUBLIC_ env vars get re-inlined
// after the Supabase project migration (v2 — vars were deleted and
// recreated from scratch after an edit-in-place didn't propagate).
export const metadata: Metadata = {
  title: "SenTrajet — Covoiturage interurbain au Sénégal",
  description:
    "Trouvez ou proposez un trajet en covoiturage entre les 14 régions du Sénégal. Réservation en ligne, paiement par Wave et Orange Money.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-border py-6 text-center text-xs text-muted">
          <p>SenTrajet — {new Date().getFullYear()} · Fait avec ❤️ au Sénégal</p>
          <Link
            href="/politique-de-confidentialite"
            className="mt-1 inline-block hover:text-foreground hover:underline"
          >
            Politique de confidentialité
          </Link>
        </footer>
      </body>
    </html>
  );
}
