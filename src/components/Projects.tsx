import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { projects } from "@/data/projects";

export function Projects() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.12, 0.9, 1], [0, 1, 1, 0.65]);
    const scale = useTransform(scrollYProgress, [0, 0.22], [0.94, 1]);

    return (
        <section id="projetos" className="relative overflow-hidden px-6 py-32" ref={containerRef}>
            <div className="absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-linear-to-r from-transparent via-primary/35 to-transparent" />

            <motion.div
                className="container relative z-10 mx-auto max-w-7xl"
                style={{ opacity, scale }}
            >
                <div className="mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-3xl space-y-4">
                        <span className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-[0.24em] text-primary">
                            <ArrowUpRight className="h-4 w-4" />
                            Projetos em destaque
                        </span>
                        <h2 className="font-display text-5xl font-black leading-none tracking-normal md:text-7xl">
                            Provas visuais de que eu entrego.
                        </h2>
                    </div>
                    <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                        Produtos com propósito, stack moderna e preocupação real com a experiência de quem usa.
                    </p>
                </div>

                <motion.div
                    className="grid gap-7 md:grid-cols-2"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.11 } }
                    }}
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            variants={{
                                hidden: { opacity: 0, y: 46, scale: 0.94 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] }
                                }
                            }}
                            className="group project-card-tilt transition-transform duration-500"
                        >
                            <Card className="h-full overflow-hidden rounded-sm border-border/45 bg-card/35 p-0 backdrop-blur-xl transition-all duration-500 hover:border-primary/55 hover:shadow-[0_28px_90px_oklch(0_0_0_/_0.38)]">
                                <div className="relative aspect-[16/10] overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        unoptimized={project.image.endsWith(".svg")}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                                    />
                                    <div className={`absolute inset-0 bg-linear-to-br ${project.color} opacity-45 mix-blend-screen transition-opacity duration-500 group-hover:opacity-70`} />
                                    <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
                                    <div className="absolute left-5 top-5 rounded-sm border border-primary/25 bg-background/55 px-3 py-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary backdrop-blur">
                                        #{String(index + 1).padStart(2, "0")}
                                    </div>
                                </div>

                                <div className="space-y-6 p-7">
                                    <div className="space-y-2">
                                        <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-primary/80">
                                            {project.subtitle}
                                        </p>
                                        <h3 className="font-display text-4xl font-black tracking-normal transition-colors group-hover:text-primary">
                                            {project.title}
                                        </h3>
                                    </div>

                                    <p className="text-lg leading-relaxed text-muted-foreground">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-sm border border-primary/15 bg-primary/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.12em] text-primary"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="grid gap-3 pt-2 sm:grid-cols-2">
                                        <Button
                                            variant="outline"
                                            className="group/button rounded-sm border-primary/20 bg-background/35 py-6 font-bold uppercase tracking-[0.12em] hover:bg-primary/10"
                                            asChild
                                        >
                                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                <Github className="h-5 w-5" />
                                                Código
                                            </a>
                                        </Button>
                                        <Button
                                            className="group/button rounded-sm bg-primary py-6 font-black uppercase tracking-[0.12em] text-primary-foreground hover:bg-primary"
                                            asChild
                                        >
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="h-5 w-5 transition-transform group-hover/button:-translate-y-1 group-hover/button:translate-x-1" />
                                                Live demo
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}
