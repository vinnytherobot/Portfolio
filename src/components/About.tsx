import { Code, Heart, Rocket, Sparkles, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const highlights = [
    {
        icon: Code,
        title: "Código que aguenta pressão",
        description: "Arquitetura legível, componentização limpa e decisões técnicas que ajudam o time a seguir rápido.",
    },
    {
        icon: Rocket,
        title: "Performance como argumento",
        description: "Interfaces rápidas, feedback instantâneo e páginas que passam confiança antes da primeira conversa.",
    },
    {
        icon: Heart,
        title: "UX que vende competência",
        description: "Cada tela é pensada para clareza, intenção e sensação de produto bem cuidado.",
    },
];

export function About() {
    return (
        <section id="sobre" className="relative overflow-hidden px-6 py-28">
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/35 to-transparent" />
            <div className="absolute -left-32 top-24 h-72 w-72 rounded-full border border-primary/10" />
            <motion.div
                className="container relative z-10 mx-auto max-w-6xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.25 }}
            >
                <div className="mb-16 grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
                    <div className="space-y-4">
                        <span className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-[0.24em] text-primary">
                            <Sparkles className="h-4 w-4" />
                            Sobre mim
                        </span>
                        <h2 className="font-display text-5xl font-black leading-none tracking-normal text-balance md:text-7xl">
                            Mais que dev, um acelerador de produto.
                        </h2>
                    </div>
                    <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                        Sou desenvolvedor full stack com mais de 4 anos criando soluções web. Meu diferencial é conectar
                        engenharia, UX e senso de entrega para transformar ideias complexas em experiências simples,
                        elegantes e memoráveis.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                    <motion.div
                        className="signal-panel scanline rounded-sm p-7"
                        whileHover={{ y: -6 }}
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    >
                        <div className="flex items-center gap-3 text-primary">
                            <User className="h-8 w-8" />
                            <h3 className="font-display text-3xl font-black">Full Stack com visão de UX</h3>
                        </div>
                        <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted-foreground">
                            <p>
                                Eu gosto de criar produtos que parecem simples porque a complexidade foi bem resolvida por
                                trás. Do banco ao pixel, busco escolhas que deixam a aplicação clara, rápida e fácil de evoluir.
                            </p>
                            <p>
                                Em entrevistas, isso aparece como maturidade: comunicação direta, senso de produto e código
                                feito para durar.
                            </p>
                        </div>
                    </motion.div>

                    <div className="grid gap-4">
                        {highlights.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, x: 34 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.12, duration: 0.6, ease: "easeOut" }}
                                viewport={{ once: true, amount: 0.25 }}
                                key={item.title}
                            >
                                <Card className="group rounded-sm border-border/45 bg-card/35 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_24px_80px_oklch(0_0_0_/_0.32)]">
                                    <div className="flex items-start gap-5">
                                        <div className="rounded-sm border border-primary/20 bg-primary/10 p-3 text-primary transition-all duration-500 group-hover:rotate-3 group-hover:bg-primary group-hover:text-primary-foreground">
                                            <item.icon className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-display text-2xl font-black">{item.title}</h4>
                                            <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    )
}
