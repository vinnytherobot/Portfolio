"use client"

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            setIsScrolled(window.scrollY > 50);
            setScrollProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { label: "Início", href: "#home" },
        { label: "Sobre", href: "#sobre" },
        { label: "Skills", href: "#skills" },
        { label: "Projetos", href: "#projetos" },
        { label: "Contato", href: "#contato" },
    ];

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
        setIsMobileMenuOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen
                ? "border-b border-primary/15 bg-background/72 shadow-[0_18px_70px_oklch(0_0_0_/_0.32)] backdrop-blur-2xl"
                : "bg-transparent"
                }`}
        >
            <div
                className="absolute left-0 top-0 h-px origin-left bg-linear-to-r from-primary via-accent to-cyan-300 transition-transform duration-150"
                style={{ transform: `scaleX(${scrollProgress})`, width: "100%" }}
            />
            <div className="container mx-auto px-6">
                <div className="flex h-20 items-center justify-between">
                    <a
                        href="#home"
                        className="font-display text-xl font-black uppercase tracking-[0.28em] text-gradient-signal md:text-2xl"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection("#home");
                        }}
                    >
                        VINNYTHEROBOT
                    </a>

                    <div className="hidden items-center gap-8 md:flex">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className="group relative text-sm font-bold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
                            >
                                {item.label}
                                <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                            </a>
                        ))}
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-sm border border-border/60 bg-card/30 md:hidden"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Abrir menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </Button>
                </div>

                {isMobileMenuOpen && (
                    <div className="pb-6 md:hidden">
                        <div className="flex flex-col gap-3">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(item.href);
                                    }}
                                    className="rounded-sm border border-border/40 bg-card/25 px-4 py-3 font-bold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}
