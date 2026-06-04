import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Instagram, Mail, Phone, Sparkles } from "lucide-react";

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

export function Contact() {
    return (
        <section id="contato" className="relative overflow-hidden bg-secondary/25 px-6 py-28">
            <div className="absolute inset-0 kinetic-grid opacity-20 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" />
            <div className="container relative z-10 mx-auto max-w-6xl">
                <motion.div
                    className="energy-border rounded-sm"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.25 }}
                >
                    <div className="signal-panel scanline rounded-sm p-7 md:p-10">
                        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                            <div className="space-y-6">
                                <span className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-[0.24em] text-primary">
                                    <Sparkles className="h-4 w-4" />
                                    Próximo passo
                                </span>
                                <h2 className="font-display text-5xl font-black leading-none tracking-normal text-balance md:text-7xl">
                                    Vamos transformar atenção em proposta?
                                </h2>
                                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                                    Estou aberto a oportunidades, projetos e conversas técnicas. Se a vaga pede alguém que
                                    entrega produto bonito, rápido e bem pensado, vale me chamar.
                                </p>
                                <Button
                                    size="xl"
                                    className="group rounded-sm bg-primary px-8 font-black uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary"
                                    asChild
                                >
                                    <a href="mailto:vinnytherobot.code@gmail.com">
                                        <Mail className="h-5 w-5" />
                                        Enviar email
                                        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                    </a>
                                </Button>
                            </div>

                            <div className="space-y-4">
                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        initial={{ opacity: 0, x: 28 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        key={info.label}
                                    >
                                        <Card className="rounded-sm border-border/45 bg-background/35 p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/50">
                                            <a
                                                href={info.href}
                                                className="group flex items-start gap-4"
                                            >
                                                <div className="rounded-sm border border-primary/20 bg-primary/10 p-3 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                                                    <info.icon className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <h3 className="font-display text-xl font-black transition-colors group-hover:text-primary">
                                                        {info.label}
                                                    </h3>
                                                    <p className="break-all text-muted-foreground">{info.value}</p>
                                                </div>
                                            </a>
                                        </Card>
                                    </motion.div>
                                ))}

                                <div className="grid grid-cols-2 gap-3 pt-2">
                                    {socialLinks.map((social, index) => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 24 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.25 + index * 0.1, duration: 0.5, ease: "easeOut" }}
                                            viewport={{ once: true, amount: 0.3 }}
                                            key={social.label}
                                        >
                                            <Button
                                                variant="outline"
                                                className="w-full rounded-sm border-primary/30 bg-background/25 py-6 font-bold uppercase tracking-[0.12em] hover:bg-primary/10"
                                                asChild
                                            >
                                                <a
                                                    href={social.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <social.icon className="h-5 w-5" />
                                                    {social.label}
                                                </a>
                                            </Button>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
