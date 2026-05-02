import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-pj",
  display: "swap",
});

export const metadata = {
  title: "Kaviprakaash V R | AI & Full Stack Developer",
  description:
    "Portfolio of Kaviprakaash V R — AI & Full Stack Developer specializing in machine learning, data engineering, and full-stack applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-slate-950 font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
