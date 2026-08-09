import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { categoryMeta, getPostsByCategory } from "@/data/allPosts";

const Category = () => {
  const { slug = "" } = useParams();
  const meta = (categoryMeta as any)[slug];
  const posts = getPostsByCategory(slug);

  const title = meta ? `${meta.name} - eFuxico` : "Categoria - eFuxico";

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={meta?.description || "Categoria eFuxico"} />
        <link rel="canonical" href={`https://efuxico.com.br/categoria/${slug}`} />
      </Helmet>

      <Header />

      <main className="container mx-auto px-4 py-6">
        <div className="card-premium mb-8 p-6 md:p-9">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-gold" />
          <p className="eyebrow mb-2">Categoria</p>
          <h1 className="font-display text-4xl md:text-5xl font-black tracking-tight mb-3">
            {meta?.name || "Categoria"}
          </h1>
          <div className="rule-gold-solid w-14 mb-4" />
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {meta?.description || ""}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
                {posts.map((post, index) => (
                  <PostCard key={index} {...post} />
                ))}
              </div>
            ) : (
              <div className="card-premium p-8 text-center">
                <p className="text-lg font-semibold mb-2">
                  Nenhum artigo publicado nesta categoria ainda.
                </p>
                <p className="text-muted-foreground mb-6">
                  Estamos preparando conteúdo novo. Enquanto isso, explore
                  outras categorias.
                </p>
                <Button asChild>
                  <Link to="/">Voltar para o início</Link>
                </Button>
              </div>
            )}
          </div>

          <Sidebar />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Category;
