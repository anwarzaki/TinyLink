import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "TinyLink - URL Shortener",
  description: "Simple and fast URL shortener",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`min-h-screen bg-background text-foreground antialiased ${inter.variable}`}>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'hsl(var(--color-card))',
              color: 'hsl(var(--color-foreground))',
              border: '1px solid hsl(var(--color-border))',
            },
            success: {
              iconTheme: {
                primary: 'hsl(221.2 83.2% 53.3%)',
                secondary: 'white',
              },
            },
          }}
        />
        <main className="container mx-auto px-4 py-8 max-w-5xl">
          <header className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight text-primary">
              <a href="/">TinyLink</a>
            </h1>
            <nav>
              <a
                href="/"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                Dashboard
              </a>
            </nav>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
