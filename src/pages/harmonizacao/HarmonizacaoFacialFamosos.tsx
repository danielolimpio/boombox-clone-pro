import { Helmet } from "react-helmet";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import SocialShare from "@/components/SocialShare";
import AuthorBio from "@/components/AuthorBio";
import { Link } from "react-router-dom";
import capaImage from "@/assets/harmonizacao/capa-harmonizacao-facial.jpg";
import procedimentosImage from "@/assets/harmonizacao/procedimentos-preenchimento.jpg";
import resultadoImage from "@/assets/harmonizacao/resultado-natural.jpg";

const TITLE = "Antes e Depois da Harmonização Facial dos Famosos: o Guia Completo";
const DESCRIPTION =
  "Guia comparativo da harmonização facial entre famosos: procedimentos, preços, riscos, tempo de duração e como identificar um resultado natural no antes e depois.";
const URL = "https://efuxico.com.br/antes-e-depois-harmonizacao-facial-famosos";

const procedimentos = [
  {
    nome: "Preenchimento labial",
    substancia: "Ácido hialurônico",
    duracao: "8 a 12 meses",
    preco: "R$ 1.200 a R$ 2.500",
    efeito: "Aumenta volume e corrige assimetrias dos lábios",
  },
  {
    nome: "Preenchimento de mandíbula (jawline)",
    substancia: "Ácido hialurônico de alta sustentação",
    duracao: "12 a 18 meses",
    preco: "R$ 2.500 a R$ 6.000",
    efeito: "Define o contorno entre rosto e pescoço",
  },
  {
    nome: "Preenchimento de malar",
    substancia: "Ácido hialurônico",
    duracao: "12 a 18 meses",
    preco: "R$ 2.000 a R$ 4.500",
    efeito: "Projeta as maçãs do rosto e sustenta o terço médio",
  },
  {
    nome: "Rinomodelação",
    substancia: "Ácido hialurônico",
    duracao: "10 a 18 meses",
    preco: "R$ 1.800 a R$ 4.000",
    efeito: "Disfarça giba nasal e eleva a ponta do nariz, sem cirurgia",
  },
  {
    nome: "Toxina botulínica",
    substancia: "Botox / Dysport",
    duracao: "3 a 6 meses",
    preco: "R$ 800 a R$ 2.500",
    efeito: "Suaviza rugas dinâmicas da testa, glabela e olhos",
  },
  {
    nome: "Bioestimulador de colágeno",
    substancia: "Ácido poli-L-lático ou hidroxiapatita de cálcio",
    duracao: "18 a 24 meses",
    preco: "R$ 2.000 a R$ 5.000",
    efeito: "Melhora firmeza e qualidade da pele de forma progressiva",
  },
];

const faq = [
  {
    q: "O que é harmonização facial?",
    a: "Harmonização facial é o nome comercial de um conjunto de procedimentos estéticos minimamente invasivos — preenchimentos com ácido hialurônico, toxina botulínica, bioestimuladores e fios — combinados em um plano único para equilibrar as proporções do rosto. Não é um procedimento isolado, e sim uma estratégia de planejamento facial.",
  },
  {
    q: "Quanto custa uma harmonização facial no Brasil?",
    a: "Depende de quantas áreas serão tratadas. Sessões pontuais de toxina botulínica partem de cerca de R$ 800, enquanto planos completos combinando mandíbula, malar, lábios e bioestimuladores costumam variar entre R$ 6.000 e R$ 20.000. Valores mudam conforme a cidade, a experiência do profissional e a marca do produto.",
  },
  {
    q: "A harmonização facial é permanente?",
    a: "Não. Os preenchimentos com ácido hialurônico duram em média de 8 a 18 meses e são absorvidos pelo organismo. A toxina botulínica dura de 3 a 6 meses e os bioestimuladores, até 24 meses. Produtos definitivos, como o PMMA, não são recomendados para uso estético facial por sociedades médicas justamente por não poderem ser removidos com facilidade.",
  },
  {
    q: "Por que algumas harmonizações ficam artificiais?",
    a: "Na maioria das vezes por excesso de volume aplicado em pouco tempo, por repetir procedimentos antes da absorção do produto anterior ou por copiar um padrão de rosto que não combina com a anatomia da pessoa. O resultado típico é o chamado 'rosto de bola': maçãs infladas, mandíbula larga e lábios projetados.",
  },
  {
    q: "É possível reverter uma harmonização facial mal feita?",
    a: "Quando o produto usado é ácido hialurônico, sim: a enzima hialuronidase dissolve o preenchimento em poucos dias. Já bioestimuladores e produtos permanentes exigem tratamentos mais longos ou até intervenção cirúrgica, motivo pelo qual a escolha do material importa tanto quanto a técnica.",
  },
  {
    q: "Quem pode realizar harmonização facial?",
    a: "No Brasil, procedimentos injetáveis faciais são atribuição de médicos, cirurgiões-dentistas e, em situações específicas, de outros profissionais autorizados por seus conselhos. Sempre confirme o registro no conselho de classe e desconfie de preços muito abaixo do mercado.",
  },
];

const HarmonizacaoFacialFamosos = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: `https://efuxico.com.br${capaImage}`,
    author: { "@type": "Person", name: "Daniel Olimpio", url: "https://efuxico.com.br/sobre" },
    publisher: {
      "@type": "Organization",
      name: "eFuxico",
      logo: { "@type": "ImageObject", url: "https://efuxico.com.br/favicon.ico" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
    inLanguage: "pt-BR",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Harmonização Facial dos Famosos: Antes e Depois | eFuxico</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={`https://efuxico.com.br${capaImage}`} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="container mx-auto px-4 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2">
              <article className="bg-card rounded-lg p-4 sm:p-6 shadow-lg">
                <h1 className="text-2xl sm:text-4xl font-bold mb-4">{TITLE}</h1>
                <p className="text-sm text-muted-foreground mb-6">
                  por <span className="text-foreground">Daniel Olimpio</span> • atualizado em agosto de 2026
                </p>

                <div className="mb-8">
                  <img
                    src={capaImage}
                    alt="Comparativo antes e depois de harmonização facial mostrando contorno de mandíbula e maçãs do rosto"
                    width={1200}
                    height={675}
                    className="w-full rounded-lg shadow-md"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Imagem ilustrativa produzida para fins editoriais — não retrata uma celebridade real.
                  </p>
                </div>

                <div className="prose max-w-none text-foreground space-y-4">
                  <p className="text-lg leading-relaxed">
                    Poucas expressões cresceram tanto nas buscas dos brasileiros quanto “harmonização facial”. O termo,
                    popularizado a partir de 2018 por clínicas de estética e por famosos que exibiram mudanças no rosto
                    entre uma temporada e outra de novela, virou sinônimo de um antes e depois que não passa pela mesa de
                    cirurgia. Este guia compara os procedimentos que compõem a técnica, explica o que muda no rosto em
                    cada um deles e mostra por que alguns resultados parecem naturais enquanto outros viram meme na
                    internet.
                  </p>

                  <h2 className="text-2xl font-bold mt-8 mb-4">O que é (e o que não é) harmonização facial</h2>
                  <p className="text-lg leading-relaxed">
                    Ao contrário do que o nome sugere, harmonização facial não é um procedimento único. É um plano de
                    tratamento que combina diferentes técnicas injetáveis para equilibrar proporções entre os três terços
                    do rosto: superior (testa e sobrancelhas), médio (maçãs e nariz) e inferior (lábios, mento e
                    mandíbula). O profissional avalia ângulos, simetria e sustentação da pele antes de decidir onde
                    aplicar cada produto — daí a etapa de marcação com lápis dermatográfico que aparece nos bastidores das
                    clínicas.
                  </p>
                  <p className="text-lg leading-relaxed">
                    O que a harmonização não faz: remover pele sobrando, alterar estruturas ósseas ou substituir uma
                    cirurgia plástica. Casos de flacidez avançada, desvio de septo ou grandes correções de perfil continuam
                    sendo território do cirurgião. Confundir os dois caminhos é a origem de boa parte das frustrações — e
                    do excesso de produto aplicado na tentativa de obter, com preenchedor, um efeito que só o bisturi
                    entrega.
                  </p>

                  <div className="my-8">
                    <img
                      src={procedimentosImage}
                      alt="Profissional marcando pontos de aplicação no rosto de uma paciente antes da harmonização facial"
                      width={1200}
                      height={675}
                      loading="lazy"
                      className="w-full rounded-lg shadow-md"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      A marcação prévia dos pontos de aplicação é o que diferencia um plano personalizado de um protocolo
                      padronizado.
                    </p>
                  </div>

                  <h2 className="text-2xl font-bold mt-8 mb-4">Comparativo: os 6 procedimentos mais pedidos</h2>
                  <p className="text-lg leading-relaxed">
                    A tabela abaixo reúne os procedimentos que mais aparecem nos antes e depois de famosos brasileiros,
                    com faixas de preço praticadas em grandes capitais em 2026. Os valores são estimativas de mercado e
                    variam bastante conforme a região, a quantidade de produto e a formação do profissional.
                  </p>

                  <div className="overflow-x-auto my-6">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="py-3 pr-4 font-bold">Procedimento</th>
                          <th className="py-3 pr-4 font-bold">Substância</th>
                          <th className="py-3 pr-4 font-bold">Duração</th>
                          <th className="py-3 pr-4 font-bold">Faixa de preço</th>
                          <th className="py-3 font-bold">Efeito no antes e depois</th>
                        </tr>
                      </thead>
                      <tbody>
                        {procedimentos.map((p) => (
                          <tr key={p.nome} className="border-b border-border/50 align-top">
                            <td className="py-3 pr-4 font-semibold text-primary">{p.nome}</td>
                            <td className="py-3 pr-4">{p.substancia}</td>
                            <td className="py-3 pr-4">{p.duracao}</td>
                            <td className="py-3 pr-4">{p.preco}</td>
                            <td className="py-3">{p.efeito}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <h2 className="text-2xl font-bold mt-8 mb-4">
                    Por que o rosto dos famosos muda tanto entre uma temporada e outra
                  </h2>
                  <p className="text-lg leading-relaxed">
                    Três fatores explicam a maior parte das transformações que o público percebe em atrizes, cantoras e
                    influenciadores. O primeiro é o acúmulo: como o ácido hialurônico leva meses para ser absorvido,
                    aplicações repetidas em intervalos curtos somam volume que nunca desapareceu por completo. O segundo é
                    a padronização — quando o mesmo desenho de mandíbula e de lábios é replicado em rostos diferentes, o
                    resultado é o efeito “rostos iguais” que dominou o feed nos últimos anos.
                  </p>
                  <p className="text-lg leading-relaxed">
                    O terceiro fator é a iluminação. Boa parte das comparações que viralizam coloca lado a lado uma foto de
                    paparazzo em luz dura do meio-dia e uma foto de tapete vermelho com iluminação profissional, maquiagem
                    de contorno e retoque digital. Antes de atribuir uma mudança a procedimentos, vale observar ângulo,
                    peso, corte de cabelo e maquiagem: variáveis que alteram o rosto sem nenhuma agulha envolvida.
                  </p>

                  <h2 className="text-2xl font-bold mt-8 mb-4">
                    Como identificar um resultado natural em uma foto de antes e depois
                  </h2>
                  <ul className="list-disc pl-6 space-y-2 text-lg leading-relaxed">
                    <li>
                      <strong>A expressão continua funcionando:</strong> a pessoa sorri, franze a testa e levanta as
                      sobrancelhas. Rosto congelado indica excesso de toxina botulínica.
                    </li>
                    <li>
                      <strong>A assimetria natural foi preservada:</strong> nenhum rosto humano é simétrico, e resultados
                      perfeitamente espelhados costumam parecer artificiais.
                    </li>
                    <li>
                      <strong>Não há “degraus” de contorno:</strong> transições visíveis entre maçã do rosto e têmpora
                      denunciam volume mal distribuído.
                    </li>
                    <li>
                      <strong>Os lábios mantêm o arco do cupido:</strong> quando o filtro labial some e o lábio superior
                      avança à frente do nariz de perfil, houve excesso de preenchedor.
                    </li>
                    <li>
                      <strong>O terço inferior conversa com o restante:</strong> mandíbula muito larga em um rosto de terço
                      médio estreito cria o aspecto quadrado típico das harmonizações exageradas.
                    </li>
                  </ul>

                  <div className="my-8">
                    <img
                      src={resultadoImage}
                      alt="Mulher observando o resultado natural de procedimentos estéticos faciais em uma clínica"
                      width={1200}
                      height={675}
                      loading="lazy"
                      className="w-full rounded-lg shadow-md"
                    />
                  </div>

                  <h2 className="text-2xl font-bold mt-8 mb-4">Riscos e cuidados antes de marcar a sessão</h2>
                  <p className="text-lg leading-relaxed">
                    Procedimentos injetáveis são seguros quando executados por profissional habilitado, com produto
                    registrado na Anvisa e em ambiente adequado — mas não são isentos de risco. As complicações mais
                    relatadas incluem edema prolongado, nódulos, assimetrias e, em casos raros porém graves, obstrução
                    vascular, que pode levar à necrose de pele ou perda visual quando o produto é injetado dentro de um
                    vaso. Por isso, a existência de hialuronidase disponível na clínica e o conhecimento anatômico do
                    aplicador importam mais do que a marca do preenchedor.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Antes de agendar, confirme o registro do profissional no conselho de classe (CRM, CRO ou equivalente),
                    peça para ver a embalagem lacrada do produto, pergunte quantos mililitros serão usados em cada região e
                    desconfie de pacotes fechados que prometem “rosto novo” em uma única sessão. Um planejamento bem feito
                    quase sempre é fracionado, com reavaliação após 15 a 30 dias.
                  </p>

                  <p className="text-sm text-muted-foreground border-l-4 border-primary pl-4 mt-8">
                    <strong>Aviso:</strong> este conteúdo tem caráter informativo e jornalístico e não substitui consulta,
                    diagnóstico ou orientação de um profissional de saúde habilitado. Nenhum procedimento é atribuído aqui a
                    uma celebridade específica sem confirmação pública da própria pessoa.
                  </p>

                  <h2 className="text-2xl font-bold mt-8 mb-4">Perguntas Frequentes</h2>
                  <div className="space-y-6">
                    {faq.map((item) => (
                      <div key={item.q}>
                        <h3 className="text-xl font-bold mb-2">{item.q}</h3>
                        <p className="text-lg leading-relaxed">{item.a}</p>
                      </div>
                    ))}
                  </div>

                  <h2 className="text-2xl font-bold mt-8 mb-4">Continue lendo no eFuxico</h2>
                  <ul className="list-disc pl-6 space-y-2 text-lg">
                    <li>
                      <Link className="text-primary hover:underline" to="/xuxa-meneghel-antes-depois-maquiagem">
                        10 Celebridades Antes e Depois da Maquiagem
                      </Link>
                    </li>
                    <li>
                      <Link className="text-primary hover:underline" to="/categoria/celebridades">
                        Todas as matérias de Celebridades
                      </Link>
                    </li>
                  </ul>
                </div>

                <SocialShare url={URL} title={TITLE} />
                <AuthorBio />
              </article>
            </div>

            <Sidebar />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HarmonizacaoFacialFamosos;
