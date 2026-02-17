import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
    motion,
    useScroll,
    useTransform
} from "framer-motion";
import {
    Layout,
    Server,
    Settings,
    Smartphone,
    Users,
    ChevronRight
} from "lucide-react";
import { useRef } from "react";

export function Skills() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const translateY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

    const skillCategories = [
        {
            title: "Frontend",
            icon: Layout,
            skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
            color: "text-blue-400"
        },
        {
            title: "Backend",
            icon: Server,
            skills: ["Node.js", "Express", "PostgreSQL", "Prisma", "REST APIs", "TypeScript"],
            color: "text-purple-400"
        },
        {
            title: "Mobile",
            icon: Smartphone,
            skills: ["React Native", "Expo", "Responsive Design", "TypeScript"],
            color: "text-emerald-400"
        },
        {
            title: "DevOps & Tools",
            icon: Settings,
            skills: ["Docker", "Git/Github", "CI/CD", "Vercel", "Linux"],
            color: "text-orange-400"
        },
        {
            title: "Soft Skills",
            icon: Users,
            skills: ["Trabalho em equipe", "Comunicação", "Resolução de Problemas", "Agilidade"],
            color: "text-pink-400"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1] as any
            }
        }
    };

    return (
        <section id="skills" className="py-32 px-6 bg-secondary/10 relative overflow-hidden" ref={containerRef}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(var(--primary),0.05),transparent)] pointer-events-none" />

            <motion.div
                className="container mx-auto max-w-6xl relative z-10"
                style={{ y: translateY }}
            >
                <div className="text-center mb-20 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-medium tracking-widest uppercase text-sm"
                    >
                        Expertise técnica
                    </motion.span>
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                        Minhas Habilidades
                    </h2>
                    <div className="w-24 h-1.5 bg-linear-to-r from-primary via-accent to-primary mx-auto rounded-full"></div>
                </div>

                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="group"
                        >
                            <Card className="p-8 h-full bg-card/40 backdrop-blur-xl border-border/50 hover:border-primary/40 transition-all duration-300">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`p-3 rounded-xl bg-primary/10 ${category.color}`}>
                                        <category.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold tracking-tight">
                                        {category.title}
                                    </h3>
                                </div>

                                <div className="flex flex-wrap gap-2.5">
                                    {category.skills.map((skill, skillIndex) => (
                                        <Badge
                                            key={skillIndex}
                                            variant="secondary"
                                            className="px-4 py-1.5 text-xs font-semibold bg-primary/5 hover:bg-primary/15 border border-primary/10 transition-colors cursor-default"
                                        >
                                            <ChevronRight className="w-3 h-3 mr-1 opacity-50" />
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