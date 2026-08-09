import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import logoEfuxicoWhite from "@/assets/efuxico-logo-white.png";
import logoEfuxicoDark from "@/assets/efuxico-logo-dark.png";

const Footer = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative mt-16 text-background dark:text-foreground overflow-hidden bg-[hsl(30_10%_7%)] dark:bg-[hsl(30_8%_6%)]">
      <div className="h-[3px] w-full bg-gradient-gold" />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(700px 320px at 15% 0%, hsl(var(--primary) / 0.10), transparent 60%), radial-gradient(600px 300px at 85% 10%, hsl(var(--secondary) / 0.10), transparent 60%)",
        }}
      />
      <div className="container relative mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">Comentários Recentes</h3>
            <div className="space-y-3 text-sm text-white/70">
              <p>Ana em "Fatos Incríveis Sobre a Vida Selvagem"</p>
              <p>João em "Melhores Festivais de Música 2025"</p>
              <p>Maria em "Dicas de Fotografia Para Iniciantes"</p>
            </div>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <img src={isDark ? logoEfuxicoDark : logoEfuxicoWhite} alt="eFuxico" className="h-16" />
            </div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">Junte-se à Nossa Comunidade</h3>
            <div className="flex justify-center gap-3 mb-4">
              <Button variant="outline" size="icon" className="rounded-full text-white bg-white/5 border-white/15 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full text-white bg-white/5 border-white/15 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full text-white bg-white/5 border-white/15 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full text-white bg-white/5 border-white/15 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">Navegação</h3>
            <div className="space-y-2 text-sm text-white/70">
              <Link to="/" className="block hover:text-primary transition-colors">Home</Link>
              <Link to="/sobre" className="block hover:text-primary transition-colors">Sobre</Link>
              <Link to="/recentes" className="block hover:text-primary transition-colors">Recentes</Link>
              <Link to="/tendencias" className="block hover:text-primary transition-colors">Tendências</Link>
              <Link to="/hot" className="block hover:text-primary transition-colors">Hot</Link>
              <Link to="/populares" className="block hover:text-primary transition-colors">Populares</Link>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4 text-white">Aviso Legal</h3>
            <p className="text-sm text-white/70 mb-4 leading-relaxed">
              Todo o conteúdo é para fins de entretenimento. As opiniões expressas são dos autores.
            </p>
            <div className="space-y-2 text-sm text-white/70">
              <p><strong>Telefone:</strong> (12) 98251-9116</p>
              <p><strong>E-mail:</strong> contato@efuxico.com.br</p>
              <p><strong>Endereço:</strong> A. Julia Freire, 1200 - João Pessoa - PB</p>
            </div>
          </div>
        </div>

        <div className="rule-gold opacity-50 mb-8" />
        <div className="pt-0">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-center md:text-left">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-white/80">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <Link to="/sobre" className="hover:text-primary transition-colors">Sobre</Link>
              <Link to="/contato" className="hover:text-primary transition-colors">Contato</Link>
              <Link to="/privacidade" className="hover:text-primary transition-colors">Privacidade</Link>
              <Link to="/termos" className="hover:text-primary transition-colors">Termos</Link>
            </div>
            <p className="text-white/50">
              © Copyright 2025 | eFuxico | Todos os Direitos Reservados | Desenvolvido por{" "}
              <a href="https://danielolimpio.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                DanielOlimpio
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
