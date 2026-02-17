import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Projects() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

    const projects = [
        {
            title: "Praxys",
            subtitle: "Gestão de Projetos Inteligente",
            description: "Plataforma robusta para visualização analítica e gerenciamento de projetos com foco em UX e performance.",
            tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind", "Drizzle"],
            image: "/praxys-preview.svg",
            github: "#",
            demo: "https://praxys.vercel.app",
            color: "from-blue-500/20 to-cyan-500/20"
        },
        {
            title: "Library API",
            subtitle: "Backend escalável para bibliotecas",
            description: "Arquitetura sólida para gerenciamento de acervos, empréstimos e autenticação segura com JWT.",
            tech: ["NodeJS", "TypeScript", "Express", "JWT", "PostgreSQL", "Prisma"],
            image: "/library-api.png",
            github: "https://github.com/vinnytherobot/library-system",
            demo: "https://library-system-fiql.onrender.com/health",
            color: "from-purple-500/20 to-pink-500/20"
        },
        {
            title: "RedaSAM",
            subtitle: "Educação & Tecnologia",
            description: "Plataforma inovadora para correção e acompanhamento de redações em tempo real.",
            tech: ["Next.js", "TypeScript", "NodeJS", "PostgreSQL", "Tailwind", "Express"],
            image: "/redasam.png",
            github: "#",
            demo: "https://redasam.vercel.app",
            color: "from-orange-500/20 to-red-500/20"
        },
        {
            title: "Achados & Perdidos SAM",
            subtitle: "Comunidade & Utilidade",
            description: "Sistema eficiente para localização e devolução de itens perdidos com interface amigável.",
            tech: ["Next.js", "TypeScript", "UploadThing","PostgreSQL","Tailwind", "Express"],
            image: "/apsam.png",
            github: "#",
            demo: "https://apsam.vercel.app",
            color: "from-green-500/20 to-teal-500/20"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1] as any
            }
        }
    };

    return (
        <section id="projetos" className="py-32 px-6 relative" ref={containerRef}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-border to-transparent" />

            <motion.div
                className="container mx-auto max-w-6xl"
                style={{ opacity, scale }}
            >
                <div className="text-center mb-20 space-y-4">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-primary font-medium tracking-widest uppercase text-sm"
                    >
                        Trabalhos recentes
                    </motion.span>
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                        Projetos em Destaque
                    </h2>
                    <div className="w-24 h-1.5 bg-linear-to-r from-primary via-accent to-primary mx-auto rounded-full"></div>
                </div>

                <motion.div
                    className="grid md:grid-cols-2 gap-10"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            className="group"
                        >
                            <Card className="relative h-full overflow-hidden bg-card/40 backdrop-blur-md border-border/50 transition-all duration-500 group-hover:border-primary/40 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                                <div className={`absolute inset-0 bg-linear-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                <div className="relative aspect-video overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent opacity-60" />
                                </div>

                                <div className="p-8 space-y-6 relative">
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-bold group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-sm font-medium text-primary/80 tracking-wide uppercase">
                                            {project.subtitle}
                                        </p>
                                    </div>

                                    <p className="text-muted-foreground leading-relaxed text-lg">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {project.tech.map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 rounded-md backdrop-blur-sm"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4 pt-6">
                                        <Button
                                            variant="outline"
                                            className="flex-1 border-primary/20 hover:bg-primary/10 rounded-xl py-6"
                                            asChild
                                        >
                                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                <Github className="w-5 h-5 mr-2" />
                                                Código
                                            </a>
                                        </Button>
                                        <Button
                                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 rounded-xl py-6"
                                            asChild
                                        >
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-5 h-5 mr-2" />
                                                Live Demo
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