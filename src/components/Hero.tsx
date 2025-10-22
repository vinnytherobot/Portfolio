import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowDown, Github, Mail } from "lucide-react";

export function Hero() {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{
                backgroundImage: `linear-gradient(rgba(15, 15, 25, 0.85), rgba(15, 15, 25, 0.9)), url('/hero-bg.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="container mx-auto px-6 z-10">
                <motion.div
                    className="max-w-4xl mx-auto text-center space-y-8"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                            Olá, eu sou{" "}
                            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                                João Vinny!
                            </span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl text-muted-foreground font-medium">
                            Desenvolvedor Full Stack
                        </h2>
                    </div>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Transformo ideias em experiências digitais incríveis. Especializado em criar soluções web modernas, escaláveis e focadas no usuário.
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center items-center">
                        <Button
                            size="lg"
                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50 transition-all hover:scale-105"
                            onClick={() => scrollToSection("projetos")}
                        >
                            Ver Projetos
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-primary/50 hover:bg-primary/10"
                            onClick={() => scrollToSection("contato")}
                        >
                            Entrar em Contato
                        </Button>
                    </div>

                    <div className="flex gap-6 justify-center pt-8">
                        <a
                            href="https://github.com/vinnytherobot"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Github className="w-6 h-6" />
                        </a>
                        <a
                            href="mailto:vinnytherobot.code@email.com"
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>
                </motion.div>
            </div>

            <button
                onClick={() => scrollToSection("sobre")}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
                aria-label="Scroll para próxima seção"
            >
                <ArrowDown className="w-8 h-8" />
            </button>
        </section>
    )
}