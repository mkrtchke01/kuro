import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FeedbackProvider from "@/components/FeedbackProvider";
import { studio } from "@/lib/data";

export const metadata = {
  metadataBase: new URL("https://kontur-arch.ru"),
  title: {
    default: `${studio.name} — архитектурное бюро в ${studio.city}`,
    template: `%s · ${studio.name}`,
  },
  description:
    "Архитектурное бюро «КОНТУР»: проектирование частных домов и общественных зданий, дизайн интерьеров, ландшафт и авторский надзор. Санкт-Петербург, с 2008 года.",
  keywords: ["архитектурное бюро", "дизайн интерьера", "проектирование дома", "Санкт-Петербург", "ландшафтный дизайн"],
  openGraph: {
    title: `${studio.name} — архитектурное бюро`,
    description: "Здания и интерьеры, честные к месту, материалу и человеку.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport = {
  themeColor: "#f5f1e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <FeedbackProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </FeedbackProvider>
      </body>
    </html>
  );
}
