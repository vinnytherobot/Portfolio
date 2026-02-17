import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowDown, Github, Mail } from "lucide-react";
import { AnimatedBackground } from "./AnimatedBackground";

export function Hero() {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="home"
            className="relative min-h-dvh flex items-center justify-center overflow-hidden bg-background"
        >
            <AnimatedBackground />

            <div className="container mx-auto px-6 z-10">
                <motion.div
                    className="max-w-4xl mx-auto text-center space-y-10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-block px-4 py-1.5 mb-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium"
                        >
                            Disponível para novos projetos
                        </motion.div>

                        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                            Olá, eu sou{" "}
                            <span className="bg-linear-to-r from-primary via-accent to-primary bg-size-[200%_auto] animate-gradient text-transparent bg-clip-text">
                                João Vinny
                            </span>
                        </h1>
                        <h2 className="text-2xl md:text-4xl text-muted-foreground font-light tracking-wide italic">
                            Desenvolvedor Full Stack & UX Enthusiast
                        </h2>
                    </div>

                    <p className="text-xl md:text-2xl text-muted-foreground/80 max-w-3xl mx-auto leading-relaxed font-light">
                        Projetando e desenvolvendo experiências digitais de <span className="text-foreground font-medium">alto impacto</span>. Transformo complexidade em interfaces simples e elegantes.
                    </p>

                    <div className="flex flex-wrap gap-5 justify-center items-center pt-4">
                        <Button
                            size="xl"
                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-all hover:scale-105 active:scale-95 rounded-full px-10 text-lg"
                            onClick={() => scrollToSection("projetos")}
                        >
                            Ver Projetos
                        </Button>
                        <Button
                            size="xl"
                            variant="outline"
                            className="border-primary/20 hover:bg-primary/5 rounded-full px-10 text-lg group"
                            onClick={() => scrollToSection("contato")}
                        >
                            <Mail className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                            Contato
                        </Button>
                    </div>

                    <div className="flex gap-8 justify-center pt-10">
                        <motion.a
                            href="https://github.com/vinnytherobot"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-125 hover:rotate-6"
                            whileHover={{ y: -5 }}
                        >
                            <Github className="w-7 h-7" />
                        </motion.a>
                        <motion.a
                            href="mailto:vinnytherobot.code@email.com"
                            className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-125 hover:-rotate-6"
                            whileHover={{ y: -5 }}
                        >
                            <Mail className="w-7 h-7" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            <motion.button
                onClick={() => scrollToSection("sobre")}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                aria-label="Scroll para próxima seção"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <ArrowDown className="w-10 h-10 font-thin" />
            </motion.button>
        </section>
    )
}