import { Eye, ArrowUp, ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import AuthorBio from "@/components/AuthorBio";
import { Link } from "react-router-dom";

interface PostCardProps {
  title: string;
  author: string;
  date: string;
  views: string;
  votes: string;
  image: string;
  category: string;
  description?: string;
  reaction?: string;
  large?: boolean;
  showAuthor?: boolean;
  link?: string;
  priority?: boolean;
}

const PostCard = ({
  title,
  author,
  date,
  views,
  votes,
  image,
  category,
  description,
  reaction,
  large = false,
  showAuthor = false,
  link,
  priority = false,
}: PostCardProps) => {
  const CardContent = (
    <article className={`group cursor-pointer card-premium card-premium-hover h-full flex flex-col ${large ? "col-span-2 row-span-2" : ""}`}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          width={large ? 800 : 400}
          height={large ? 450 : 300}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          style={{ aspectRatio: large ? "16/9" : "4/3" }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: "var(--gradient-veil)" }}
        />
        {reaction && (
          <div className="absolute top-3 left-3 rounded-full p-2 text-2xl bg-background/85 backdrop-blur shadow-premium">
            {reaction}
          </div>
        )}
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className="badge-premium badge-gold">{category}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4 md:p-5">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5 text-primary/70" strokeWidth={1.75} />
            {views}
          </span>
          <span className="flex items-center gap-1">
            <ArrowUp className="h-3.5 w-3.5 text-primary/70" strokeWidth={1.75} />
            {votes}
          </span>
          <span className="flex items-center gap-1">
            <ArrowDown className="h-3.5 w-3.5 text-muted-foreground/60" strokeWidth={1.75} />
          </span>
        </div>

        <h3 className={`font-display font-bold leading-snug transition-colors group-hover:text-primary ${large ? "text-xl md:text-2xl" : "text-lg"}`}>
          {title}
        </h3>

        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>
        )}

        <div className="mt-auto pt-3">
          <div className="rule-gold mb-3 opacity-60" />
          <p className="text-xs text-muted-foreground">
            por <span className="text-foreground font-semibold">{author}</span> • {date}
          </p>
        </div>
      </div>
      
      {showAuthor && <AuthorBio />}
    </article>
  );

  if (link) {
    return <Link to={link} className="block h-full">{CardContent}</Link>;
  }

  return CardContent;
};

export default PostCard;
