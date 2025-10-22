import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

export function Projects() {
    const projects = [
        {
            title: "Praxys (Site de Gerenciamento de Projetos)",
            description: "Site de gestão de projetos com funcionalidades de visualizar e analisar seus projetos de forma clara e objetiva",
            tech: ["Next.js", "TypeScript", "NodeJS", "Express", "UploadThing", "PostgreSQL", "Tailwind"],
            image: "/praxys-preview.svg",
            github: "#",
            demo: "https://praxys.vercel.app",
        },
        {
            title: "API de Biblioteca",
            description: "API que permite o gerenciamento de livros, empréstimos e incremento de novos livros.",
            tech: ["NodeJS", "Express", "JWT", "PostgreSQL"],
            image: "/library-api.png",
            github: "https://github.com/vinnytherobot/library-system",
            demo: "https://library-system-fiql.onrender.com/health",
        },
    ];

    return (
        <section id="projetos" className="py-24 px-6">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Projetos em Destaque
                    </h2>
                    <div className="w-20 h-1 bg-linear-to-r from-primary to-accent mx-auto"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.4, duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.3 }}
                            key={index}
                        >
                            <Card
                                key={index}
                                className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group animate-scale-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                <div className="p-6 space-y-4">
                                    <h3 className="text-2xl font-semibold group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-muted-foreground">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech, techindex) => (
                                            <span
                                                key={techindex}
                                                className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <Button
                                            variant="outline"
                                            size="lg"
                                            className="border-primary/50 hover:bg-primary/10"
                                            asChild
                                        >
                                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                <Github className="w-4 h-4" />
                                                Código
                                            </a>
                                        </Button>
                                        <Button
                                            size="lg"
                                            className="bg-primary hover:bg-primary/90"
                                            asChild
                                        >
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4" />
                                                Demo
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}