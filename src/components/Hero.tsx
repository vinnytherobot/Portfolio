import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Mail, Sparkles, Terminal } from "lucide-react";
import { AnimatedBackground } from "./AnimatedBackground";

const heroStats = [
    { value: "4+", label: "anos criando produtos" },
    { value: "12+", label: "stacks dominadas" },
    { value: "100%", label: "foco em UX e performance" },
];

const techRail = ["Next.js", "React", "TypeScript", "Node", "PostgreSQL", "Prisma", "Tailwind", "Docker"];

export function Hero() {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="home"
            className="relative min-h-dvh overflow-hidden bg-background px-6 pt-28"
        >
            <AnimatedBackground />

            <div className="container relative z-10 mx-auto grid min-h-[calc(100dvh-7rem)] max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
                <motion.div
                    className="space-y-10"
                    initial={{ opacity: 0, y: 34 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="space-y-7">
                        <motion.div
                            initial={{ opacity: 0, x: -18 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15, duration: 0.5 }}
                            className="energy-border inline-flex items-center gap-2 rounded-full bg-background/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-primary shadow-[0_0_36px_oklch(0.78_0.19_151_/_0.18)] backdrop-blur"
                        >
                            <Sparkles className="h-4 w-4" />
                            Disponível para produtos ambiciosos
                        </motion.div>

                        <div className="space-y-5">
                            <h1 className="max-w-4xl font-display text-5xl font-black leading-[0.96] tracking-normal sm:text-6xl lg:text-7xl xl:text-8xl">
                                <span className="block sm:whitespace-nowrap">Interfaces que</span>
                                <span className="text-gradient-signal">convencem</span>.
                            </h1>
                            <p className="max-w-2xl text-xl leading-relaxed text-muted-foreground md:text-2xl">
                                Desenvolvedor full stack que transforma sistemas complexos em experiências rápidas,
                                elegantes e gostosas de usar.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Button
                            size="xl"
                            className="group rounded-sm bg-primary px-8 text-base font-black uppercase tracking-[0.16em] text-primary-foreground shadow-[0_0_40px_oklch(0.78_0.19_151_/_0.22)] hover:-translate-y-1 hover:bg-primary"
                            onClick={() => scrollToSection("projetos")}
                        >
                            Ver projetos
                            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </Button>
                        <Button
                            size="xl"
                            variant="outline"
                            className="group rounded-sm border-primary/25 bg-background/45 px-8 text-base font-bold uppercase tracking-[0.16em] backdrop-blur hover:-translate-y-1 hover:bg-primary/10"
                            onClick={() => scrollToSection("contato")}
                        >
                            <Mail className="h-5 w-5 transition-transform group-hover:rotate-12" />
                            Contratar
                        </Button>
                    </div>

                    <div className="grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
                        {heroStats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.35 + index * 0.12, duration: 0.5 }}
                                className="signal-panel scanline rounded-sm p-4"
                            >
                                <div className="font-display text-3xl font-black text-primary">{stat.value}</div>
                                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex gap-5">
                        <motion.a
                            href="https://github.com/vinnytherobot"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="rounded-sm border border-border/70 bg-card/30 p-3 text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/60 hover:text-primary"
                            whileHover={{ rotate: -4 }}
                        >
                            <Github className="h-6 w-6" />
                        </motion.a>
                        <motion.a
                            href="mailto:vinnytherobot.code@gmail.com"
                            aria-label="Email"
                            className="rounded-sm border border-border/70 bg-card/30 p-3 text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/60 hover:text-primary"
                            whileHover={{ rotate: 4 }}
                        >
                            <Mail className="h-6 w-6" />
                        </motion.a>
                    </div>
                </motion.div>

                <motion.div
                    className="relative mx-auto w-full max-w-xl lg:max-w-none"
                    initial={{ opacity: 0, scale: 0.92, rotateX: 8 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="energy-border rounded-sm">
                        <div className="signal-panel scanline relative overflow-hidden rounded-sm p-5">
                            <div className="mb-5 flex items-center justify-between border-b border-border/60 pb-4">
                                <div className="flex items-center gap-2">
                                    <Terminal className="h-5 w-5 text-primary" />
                                    <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-muted-foreground">
                                        candidate.exe
                                    </span>
                                </div>
                                <span className="rounded-sm bg-primary/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
                                    online
                                </span>
                            </div>

                            <div className="space-y-4 font-mono text-sm">
                                {[
                                    ["input", "produto confuso + deadline apertado"],
                                    ["process", "arquitetura limpa + UI de alto impacto"],
                                    ["output", "experiência rápida, bonita e vendável"],
                                ].map(([key, value], index) => (
                                    <motion.div
                                        key={key}
                                        className="grid grid-cols-[5.5rem_1fr] gap-4 rounded-sm border border-border/40 bg-background/35 p-3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.45 + index * 0.18, duration: 0.45 }}
                                    >
                                        <span className="text-accent">{key}</span>
                                        <span className="text-foreground/90">{value}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-6 overflow-hidden border-y border-border/50 py-3">
                                <div className="marquee-track flex w-max gap-3">
                                    {[...techRail, ...techRail].map((tech, index) => (
                                        <span
                                            key={`${tech}-${index}`}
                                            className="rounded-sm border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.button
                onClick={() => scrollToSection("sobre")}
                className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 rounded-full border border-primary/20 bg-background/50 p-3 text-muted-foreground backdrop-blur transition-colors hover:text-primary"
                aria-label="Scroll para próxima seção"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <ArrowDown className="h-7 w-7" />
            </motion.button>
        </section>
    )
}
