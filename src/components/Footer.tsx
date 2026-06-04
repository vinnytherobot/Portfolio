export function Footer() {
    return (
        <footer className="border-t border-primary/15 px-6 py-8">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        Desenvolvido por João Vinny
                    </p>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        © {new Date().getFullYear()} Todos os direitos reservados.
                    </p>
                </div>
            </div>
        </footer>
    )
}
