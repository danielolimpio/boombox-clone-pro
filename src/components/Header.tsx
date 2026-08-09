import { Menu, Search, Moon, Sun, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import logoEfuxico from "@/assets/efuxico-logo.png";

const Header = () => {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(document.documentElement.classList.contains('dark'));
  };

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/sobre", label: "Sobre" },
    { to: "/recentes", label: "Recentes" },
    { to: "/tendencias", label: "Tendências" },
    { to: "/hot", label: "Hot" },
    { to: "/populares", label: "Populares" },
    { to: "/contato", label: "Contato" },
  ];

  const categories = [
    "Curiosidades",
    "Celebridades", 
    "Entretenimento",
    "Questionários",
    "Tecnologia"
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="bg-gradient-gold text-primary-foreground shadow-premium relative">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-[4.5rem] gap-2">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden shrink-0" aria-label="Abrir menu">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px] sm:w-[320px] bg-gradient-surface">
                  <SheetHeader>
                    <SheetTitle className="font-display text-xl">Menu</SheetTitle>
                  </SheetHeader>
                  <div className="rule-gold mt-3" />
                  <nav className="flex flex-col gap-1 mt-6">
                    {navLinks.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2.5 rounded-xl text-base font-semibold transition-colors hover:bg-primary/10 hover:text-primary"
                      >
                        {l.label}
                      </Link>
                    ))}
                    <div className="divider-dots my-4" />
                    <p className="px-3 eyebrow mb-2">Categorias</p>
                    {categories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/categoria/${cat.toLowerCase().replace(/ /g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2 rounded-xl text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {cat}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
              <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-85 min-w-0">
                <img src={logoEfuxico} alt="eFuxico" className="h-10 sm:h-12 lg:h-14" />
              </Link>
            </div>

            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="relative px-3 py-2 rounded-full text-sm xl:text-base font-semibold tracking-tight transition-all hover:bg-primary-foreground/10"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <div className="hidden xl:flex items-center gap-1 mr-2">
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <a href="https://www.facebook.com/danielolimpio.com.br" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Facebook className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <a href="https://www.instagram.com/danielolimpio_com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <a href="https://x.com/danielolimpio_" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">
                  <Twitter className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <Youtube className="h-4 w-4" />
                  </a>
                </Button>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary-foreground/15" onClick={toggleTheme} aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}>
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary-foreground/15" aria-label="Buscar">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
        <div className="h-px w-full bg-[hsl(30_20%_8%/0.18)]" />
      </div>

      <div className="surface-glass overflow-x-auto">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-start md:justify-center gap-5 sm:gap-7 md:gap-9 h-12 md:h-14 text-[0.8rem] md:text-sm whitespace-nowrap">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/categoria/${cat.toLowerCase().replace(/ /g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`}
                className="link-underline text-muted-foreground hover:text-foreground transition-colors font-semibold uppercase tracking-[0.14em]"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
