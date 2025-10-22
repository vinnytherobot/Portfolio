import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Instagram } from "lucide-react";

export function Contact() {
    const contactInfo = [
        {
            icon: Mail,
            label: "Email",
            value: "vinnytherobot.code@gmail.com",
            href: "mailto:vinnytherobot.code@gmail.com",
        },
        {
            icon: Phone,
            label: "Telefone",
            value: "+55 (85) 98764-9284",
            href: "tel:+5585987649284",
        }
    ];

    const socialLinks = [
        {
            icon: Github,
            label: "GitHub",
            href: "https://github.com/vinnytherobot",
        },
        {
            icon: Instagram,
            label: "Instagram",
            href: "https://instagram.com/jvinny.dias",
        },
    ];

    return (
        <section id="contato" className="py-24 px-6 bg-secondary/30">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    className="text-center mb-16 animate-fade-in"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Vamos Conversar?
                    </h2>
                    <div className="w-20 h-1 bg-linear-to-r from-primary to-accent mx-auto mb-6"></div>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Estou sempre aberto a novas oportunidades e colaborações. Entre em contato para discutirmos como posso contribuir com seu próximo projeto!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {contactInfo.map((info, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.4, duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true, amount: 0.3 }}
                            key={index}
                        >
                            <Card
                                key={index}
                                className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 animate-scale-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <a
                                    href={info.href}
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                                        <info.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                                            {info.label}
                                        </h3>
                                        <p className="text-muted-foreground">{info.value}</p>
                                    </div>
                                </a>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center space-y-6">
                    <motion.p
                        className="text-lg font-medium"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        Ou me encontre nas redes sociais
                    </motion.p>
                    <div className="flex gap-4 justify-center">
                        {socialLinks.map((social, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.4, duration: 0.8, ease: "easeOut" }}
                                viewport={{ once: true, amount: 0.3 }}
                                key={index}
                            >
                                <Button
                                    key={index}
                                    variant="outline"
                                    size="lg"
                                    className="border-primary/50 hover:bg-primary/10"
                                    asChild
                                >
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2"
                                    >
                                        <social.icon className="w-5 h-5" />
                                        {social.label}
                                    </a>
                                </Button>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <Button
                            size="lg"
                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50 transition-all hover:scale-105 mt-8"
                            asChild
                        >
                            <a href="mailto:vinnytherobot.code@gmail.com">
                                <Mail className="w-5 h-5 mr-2" />
                                Enviar Email
                            </a>
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}