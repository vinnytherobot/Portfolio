import { User, Code, Rocket, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export function About() {
    const highlights = [
        {
            icon: Code,
            title: "Código Limpo",
            description: "Escrevo código mantível e escalável seguindo as melhores práticas",
        },
        {
            icon: Rocket,
            title: "Performance",
            description: "Otimização constante para garantir a melhor experiência",
        },
        {
            icon: Heart,
            title: "UX First",
            description: "Foco na experiência do usuário em cada decisão de design",
        },
    ];

    return (
        <section id="sobre" className="py-24 px-6">
            <motion.div
                className="container mx-auto max-w-6xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Sobre Mim
                    </h2>
                    <div className="w-20 h-1 bg-linear-to-r from-primary to-accent mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6 animate-fade-in">
                        <div className="flex items-center gap-3 text-primary">
                            <User className="w-8 h-8" />
                            <h3 className="text-2xl font-semibold">Desenvolvedor FullStack</h3>
                        </div>

                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Sou um desenvolvedor full stack com mais de 4 anos de experiência criando soluções web inovadoras.
                            Minha paixão é transformar problemas complexos em interfaces simples e intuitivas.
                        </p>

                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Ao longo da minha carreira, trabalhei com diversas tecnologias modernas e sempre busco estar
                            atualizado com as últimas tendências do mercado. Acredito que a combinação de código de qualidade
                            com um design excepcional é a chave para criar produtos digitais de excelência.
                        </p>
                    </div>

                    <div className="grid gap-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        {highlights.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + index, duration: 0.8, ease: "easeOut" }}
                                viewport={{ once: true, amount: 0.3 }}
                                key={index}
                            >
                                <Card
                                    key={index}
                                    className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-primary/10 rounded-lg">
                                            <item.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                                            <p className="text-muted-foreground">{item.description}</p>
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