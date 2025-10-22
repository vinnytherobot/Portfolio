import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export function Skills() {
    const skillCategories = [
        {
            title: "Frontend",
            skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML/CSS"],
        },
        {
            title: "Backend",
            skills: ["Node.js", "Python", "Java", "PostgreSQL", "REST APIs", "ORM's"],
        },
        {
            title: "DevOps & Tools",
            skills: ["Git/Github", "Docker/Docker Compose", "CI/CD", "Linux", "Vercel"],
        },
        {
            title: "Soft Skills",
            skills: ["Trabalho em Equipe", "Comunicação", "Resolução de Problemas", "Gestão de Tempo", "Aprendizado Contínuo"],
        },
        {
            title: "Mobile",
            skills: ["React Native", "Expo", "Design Responsivo"]
        }
    ];

    return (
        <section id="skills" className="py-24 px-6 bg-secondary/30">
            <motion.div
                className="container mx-auto max-w-6xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Habilidades
                    </h2>
                    <div className="w-20 h-1 bg-linear-to-r from-primary to-accent mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.4, duration: 0.6, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.3 }}
                            key={index}
                        >
                            <Card
                                key={index}
                                className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all"
                            >
                                <h3 className="text-2xl font-semibold mb-6 text-primary">
                                    {category.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, skillIndex) => (
                                        <Badge
                                            key={skillIndex}
                                            variant="secondary"
                                            className="px-4 py-2 text-sm font-medium bg-primary/10 hover:bg-primary/20 border border-primary/20 transition-colors"
                                        >
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}