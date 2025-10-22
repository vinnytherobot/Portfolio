import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Portfolio of João Vinny",
    description: "Portfolio of João Vinny",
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
