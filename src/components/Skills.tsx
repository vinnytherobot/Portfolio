import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion, useScroll, useTransform } from "framer-motion";
import {
    ChevronRight,
    Layers,
    Layout,
    Server,
    Settings,
    Smartphone,
    Users,
} from "lucide-react";
import { useRef } from "react";

const skillCategories = [
    {
        title: "Frontend",
        icon: Layout,
        skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
        color: "text-cyan-300",
        level: "96%",
    },
    {
        title: "Backend",
        icon: Server,
        skills: ["Node.js", "Express", "PostgreSQL", "Prisma", "REST APIs", "TypeScript"],
        color: "text-primary",
        level: "92%",
    },
    {
        title: "Mobile",
        icon: Smartphone,
        skills: ["React Native", "Expo", "Responsive Design", "TypeScript"],
        color: "text-emerald-300",
        level: "86%",
    },
    {
        title: "DevOps & Tools",
        icon: Settings,
        skills: ["Docker", "Git/Github", "CI/CD", "Vercel", "Linux"],
        color: "text-accent",
        level: "88%",
    },
    {
        title: "Soft Skills",
        icon: Users,
        skills: ["Trabalho em equipe", "Comunicação", "Resolução de Problemas", "Agilidade"],
        color: "text-rose-300",
        level: "94%",
    },
];

export function Skills() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const translateY = useTransform(scrollYProgress, [0, 0.5], [70, 0]);

    return (
        <section id="skills" className="relative overflow-hidden bg-secondary/20 px-6 py-32" ref={containerRef}>
            <div className="absolute inset-0 kinetic-grid opacity-25 [mask-image:linear-gradient(transparent,black_22%,black_75%,transparent)]" />

            <motion.div
                className="container relative z-10 mx-auto max-w-6xl"
                style={{ y: translateY }}
            >
                <div className="mb-20 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
                    <div className="space-y-4">
                        <span className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-[0.24em] text-primary">
                            <Layers className="h-4 w-4" />
                            Stack em ação
                        </span>
                        <h2 className="font-display text-5xl font-black leading-none tracking-normal md:text-7xl">
                            Habilidades com cara de entrega real.
                        </h2>
                    </div>
                    <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                        Um conjunto técnico equilibrado para construir do conceito ao deploy, mantendo experiência,
                        manutenção e performance no mesmo nível de exigência.
                    </p>
                </div>

                <motion.div
                    className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.09, delayChildren: 0.12 }
                        }
                    }}
                >
                    {skillCategories.map((category) => (
                        <motion.div
                            key={category.title}
                            variants={{
                                hidden: { opacity: 0, scale: 0.92, y: 24 },
                                visible: {
                                    opacity: 1,
                                    scale: 1,
                                    y: 0,
                                    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                                }
                            }}
                            whileHover={{ y: -8 }}
                            className="group"
                        >
                            <Card className="scanline h-full rounded-sm border-border/45 bg-card/35 p-7 backdrop-blur-xl transition-all duration-500 hover:border-primary/50 hover:shadow-[0_24px_70px_oklch(0_0_0_/_0.34)]">
                                <div className="mb-6 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`rounded-sm border border-primary/15 bg-background/50 p-3 ${category.color}`}>
                                            <category.icon className="h-6 w-6" />
                                        </div>
                                        <h3 className="font-display text-2xl font-black tracking-normal">
                                            {category.title}
                                        </h3>
                                    </div>
                                    <span className="font-mono text-xs font-bold text-primary">{category.level}</span>
                                </div>

                                <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-muted">
                                    <motion.div
                                        className="h-full rounded-full bg-linear-to-r from-primary via-accent to-cyan-300"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: category.level }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
                                    />
                                </div>

                                <div className="flex flex-wrap gap-2.5">
                                    {category.skills.map((skill) => (
                                        <Badge
                                            key={skill}
                                            variant="secondary"
                                            className="rounded-sm border border-primary/10 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] transition-colors hover:bg-primary/15"
                                        >
                                            <ChevronRight className="h-3 w-3 opacity-55" />
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}
