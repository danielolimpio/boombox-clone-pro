import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Globe } from "lucide-react";
import { XIcon } from "lucide-react";
import authorImage from "@/assets/author-daniel.jpg";

const AuthorBio = () => {
  return (
    <div className="card-premium mt-6 p-5 md:p-6">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-gold" />
      <p className="eyebrow mb-3">Escrito por</p>
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          <div className="absolute -inset-[2px] rounded-full bg-gradient-gold opacity-80" />
          <Avatar className="relative h-16 w-16 border-2 border-card">
            <AvatarImage src={authorImage} alt="Daniel Olimpio" />
            <AvatarFallback>DO</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-base">Daniel Olimpio</h3>
          <p className="text-[0.7rem] uppercase tracking-[0.14em] text-primary/90 mb-2">Criador de Conteúdo</p>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            Escritor apaixonado e contador de histórias compartilhando conteúdo incrível diariamente.
          </p>
          <div className="rule-gold mb-3 opacity-50" />
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
              <a href="https://www.facebook.com/danielolimpio.com.br" target="_blank" rel="noopener noreferrer">
                <Facebook className="h-3 w-3" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
              <a href="https://x.com/danielolimpio_" target="_blank" rel="noopener noreferrer">
                <XIcon className="h-3 w-3" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
              <a href="https://www.instagram.com/danielolimpio_com/" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-3 w-3" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
              <a href="https://danielolimpio.com/" target="_blank" rel="noopener noreferrer">
                <Globe className="h-3 w-3" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorBio;
