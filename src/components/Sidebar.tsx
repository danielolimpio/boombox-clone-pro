import { Facebook, Instagram, Share2, Globe } from "lucide-react";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { getTrending } from "@/data/allPosts";

const Sidebar = () => {
  const leaderboard = [
    { name: "Ana Silva", points: "15.234", avatar: "AS" },
    { name: "João Santos", points: "12.890", avatar: "JS" },
    { name: "Maria Costa", points: "11.456", avatar: "MC" },
    { name: "Pedro Lima", points: "9.823", avatar: "PL" },
    { name: "Carla Souza", points: "8.567", avatar: "CS" },
  ];

  const trending = getTrending().slice(0, 5);

  return (
    <aside className="space-y-6">
      <div className="card-premium p-6">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-gold" />
        <h3 className="section-title font-display text-lg mb-5">Ranking Semanal</h3>
        <div className="space-y-3">
          {leaderboard.map((user, index) => (
            <div key={index} className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-primary/5">
              <span className={`w-6 text-center font-display font-bold text-lg ${index === 0 ? "text-gradient-gold" : "text-muted-foreground"}`}>{index + 1}</span>
              <Avatar className="h-8 w-8 ring-1 ring-border">
                <AvatarFallback>{user.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.points} pts</p>
              </div>
            </div>
          ))}
        </div>
      </div>


      <div className="card-premium p-6">
        <h3 className="section-title font-display text-lg mb-5">Em Alta</h3>
        <div className="space-y-3">
          {trending.map((post, index) => (
            <Link
              to={post.link}
              key={index}
              className="flex items-start gap-3 group rounded-xl p-1.5 transition-colors hover:bg-primary/5"
            >
              <span className="font-display text-lg font-bold text-primary/80">{index + 1}</span>
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="w-16 h-16 rounded-xl object-cover shrink-0 ring-1 ring-border"
              />
              <p className="text-sm font-medium leading-snug flex-1 line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <div className="card-premium p-6">
        <h3 className="section-title font-display text-lg mb-5">Autor em Destaque</h3>
        <div className="text-center space-y-4">
          <div className="relative mx-auto h-24 w-24">
            <div className="absolute -inset-[3px] rounded-full bg-gradient-gold opacity-80" />
            <Avatar className="relative h-24 w-24 border-2 border-card">
              <AvatarImage src={new URL("@/assets/author-daniel.jpg", import.meta.url).href} />
              <AvatarFallback>DO</AvatarFallback>
            </Avatar>
          </div>
          <div>
            <h4 className="font-display font-bold text-lg">Daniel Olimpio</h4>
            <p className="text-[0.7rem] uppercase tracking-[0.14em] text-primary/90">Criador de Conteúdo</p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Escritor apaixonado e contador de histórias compartilhando conteúdo incrível diariamente.
          </p>
          <div className="rule-gold opacity-50" />
          <div className="flex justify-center gap-6 text-sm">
            <div>
              <p className="font-display font-bold">57.504</p>
              <p className="text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">Pontos</p>
            </div>
            <div>
              <p className="font-display font-bold">234</p>
              <p className="text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">Posts</p>
            </div>
            <div>
              <p className="font-display font-bold">21.300</p>
              <p className="text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">Leituras</p>
            </div>
          </div>
          <div className="flex justify-center gap-3">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.facebook.com/danielolimpio.com.br" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Daniel Olimpio">
                <Facebook className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://x.com/danielolimpio_" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter) de Daniel Olimpio">
                <XIcon className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.instagram.com/danielolimpio_com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Daniel Olimpio">
                <Instagram className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://danielolimpio.com/" target="_blank" rel="noopener noreferrer" aria-label="Site de Daniel Olimpio">
                <Globe className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="card-premium p-6">
        <h3 className="section-title font-display text-lg mb-5">Encontre-nos Em</h3>
        <div className="flex justify-center gap-3">
          <Button variant="outline" size="icon" asChild>
            <a href="https://www.facebook.com/danielolimpio.com.br" target="_blank" rel="noopener noreferrer" aria-label="Facebook do eFuxico">
              <Facebook className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href="https://www.instagram.com/danielolimpio_com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram do eFuxico">
              <Instagram className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href="https://x.com/danielolimpio_" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter) do eFuxico">
              <XIcon className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href="https://danielolimpio.com/" target="_blank" rel="noopener noreferrer" aria-label="Site oficial">
              <Globe className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
