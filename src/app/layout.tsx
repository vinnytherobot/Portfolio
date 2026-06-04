import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "João Vinny | Full Stack Developer",
    description: "Portfólio de João Vinny, desenvolvedor full stack focado em produtos digitais rápidos, elegantes e memoráveis.",
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="pt-BR">
            <body
                suppressHydrationWarning={true}
            >
                {children}
            </body>
        </html>
    );
}
