import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";

// Logs de diagnostic pour troubleshooting fonts
console.log('[KLASSCI] Layout loading - Font system: CSS native fallback (Turbopack compatible)');

export const metadata: Metadata = {
  title: "KLASSCI Moodle - Plateforme d'Apprentissage Moderne",
  description:
    "Plateforme d'apprentissage moderne KLASSCI powered by Moodle - Formation digitale avancée",
  keywords: "KLASSCI, Moodle, Formation, E-learning, Plateforme digitale, Éducation",
  authors: [{ name: "KLASSCI" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16a34a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="font-poppins font-sans antialiased">
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "linear-gradient(135deg, #16a34a 0%, #f97316 100%)",
                color: "white",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                backdropFilter: "blur(20px)",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
