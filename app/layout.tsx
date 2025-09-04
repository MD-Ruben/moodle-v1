import type { Metadata, Viewport } from "next";
import { Poppins } from 'next/font/google';
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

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
      <body className={`${poppins.variable} font-sans antialiased`}>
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
