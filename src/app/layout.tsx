import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { FirebaseProvider } from '@/components/providers/FirebaseProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SocketProvider } from '@/components/providers/SocketProvider';
import { TranslationProvider } from '@/components/providers/TranslationProvider';
import { FirestoreSyncProvider } from '@/components/providers/FirestoreSyncProvider';
import { ContentProtection } from '@/components/security/ContentProtection';
import { Watermark } from '@/components/security/Watermark';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Compétition de Pêche - Championnat Régional 2025',
  description: 'Suivez en direct le Championnat Régional de Pêche 2025 avec classements live, statistiques et résultats en temps réel.',
  keywords: 'pêche, compétition, championnat, classement, live, temps réel',
  authors: [{ name: 'Fédération de Pêche' }],
  openGraph: {
    title: 'Championnat Régional de Pêche 2025',
    description: 'Suivez la compétition en direct',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <FirebaseProvider>
          <ThemeProvider>
            <SocketProvider>
              <TranslationProvider>
                <FirestoreSyncProvider>
                  <ContentProtection>
                    <div className="min-h-screen flex flex-col">
                      <Header />
                      <main className="flex-1">
                        {children}
                      </main>
                      <Footer />
                    </div>
                    <Watermark />
                  </ContentProtection>
                </FirestoreSyncProvider>
              </TranslationProvider>
            </SocketProvider>
          </ThemeProvider>
        </FirebaseProvider>
      </body>
    </html>
  );
}