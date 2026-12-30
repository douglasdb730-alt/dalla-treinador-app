import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Dalla Treinador | Assessoria de corrida",
  description:
    "Discípulos de Leopoldo. Conheça a assessoria de corrida Dalla Treinador.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
