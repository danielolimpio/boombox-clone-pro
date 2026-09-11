export interface CidadeAbandonada {
  slug: string;
  number: number;
  title: string;
  metaTitle: string;
  metaDescription: string;
  abandonedIn: string;
  location: string;
  population: string;
  status: string;
  imageUrl: string;
  imageAlt: string;
  paragraphs: string[];
  curiosity: string;
}

const commons = (file: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1280`;

export const cidadesAbandonadas: CidadeAbandonada[] = [
  {
    slug: "pripyat-ucrania-cidade-fantasma-chernobyl",
    number: 1,
    title: "Pripyat: A Cidade Fantasma Congelada no Tempo pelo Desastre de Chernobyl",
    metaTitle: "Pripyat hoje: a cidade abandonada de Chernobyl na Ucrânia | eFuxico",
    metaDescription:
      "Conheça Pripyat, a cidade fantasma abandonada em 1986 após o desastre de Chernobyl: história, radiação atual, o parque de diversões que nunca abriu e turismo na zona de exclusão.",
    abandonedIn: "27 de abril de 1986",
    location: "Óblast de Kiev, norte da Ucrânia",
    population: "49.360 habitantes antes da evacuação",
    status: "Zona de exclusão de 2.600 km², visitação guiada suspensa desde 2022",
    imageUrl: commons("Pripyat_-_amusement_park_04.jpg"),
    imageAlt:
      "Roda-gigante amarela enferrujada do parque de diversões abandonado de Pripyat, na Ucrânia",
    paragraphs: [
      "Pripyat foi erguida em 1970 como uma cidade-modelo soviética, planejada para abrigar os trabalhadores da usina nuclear de Chernobyl e suas famílias. Era um lugar privilegiado dentro da URSS: idade média de 26 anos, salários acima da média, quinze escolas infantis, um hospital de 410 leitos, cinema, piscina olímpica coberta e prateleiras de mercado sempre abastecidas — algo raro no país naquela época. Em 1986, quase 50 mil pessoas viviam ali, a apenas três quilômetros do reator 4.",
      "Na madrugada de 26 de abril de 1986, o reator 4 explodiu. Durante todo o dia seguinte, moradores seguiram a rotina normalmente: crianças brincaram na rua, casamentos foram celebrados e pescadores se reuniram às margens do rio. Só às 14h do dia 27, mais de 36 horas após a explosão, a evacuação foi anunciada pelos alto-falantes. Disseram aos moradores que levassem documentos e comida para três dias, porque voltariam em breve. Mil e duzentos ônibus formaram um comboio de 20 quilômetros. Ninguém voltou.",
      "O detalhe mais simbólico da cidade abandonada é o parque de diversões, com sua roda-gigante amarela que virou o retrato mundial do desastre. O parque estava programado para inaugurar em 1º de maio de 1986, no feriado do Dia do Trabalho — quatro dias depois da explosão. Testemunhas afirmam que os brinquedos chegaram a ser ligados por algumas horas no dia 27, para distrair a população durante a espera pela evacuação. Foi a única vez em que a roda-gigante funcionou.",
      "Hoje, quase quatro décadas depois, Pripyat é uma floresta urbana: raízes rompem o asfalto, javalis e alces circulam entre prédios de dez andares e cavalos-de-przewalski, espécie ameaçada, se reproduzem livremente na zona de exclusão. Os níveis de radiação nas ruas principais caíram para valores comparáveis a um voo intercontinental, mas há pontos críticos — porões, musgos e o solo do hospital — que continuam extremamente perigosos. Antes de 2022, mais de 100 mil turistas por ano visitavam o local com guias credenciados; a guerra na Ucrânia interrompeu esse fluxo. Especialistas calculam que a área só será plenamente habitável daqui a 20 mil anos.",
    ],
    curiosity:
      "O nome Pripyat vem do rio homônimo. A cidade era chamada de 'atomogrado' — cidade atômica — e havia nove outras iguais a ela espalhadas pela União Soviética.",
  },
  {
    slug: "ilha-hashima-japao-gunkanjima-abandonada",
    number: 2,
    title: "Ilha Hashima: A Cidade de Concreto Mais Densa do Mundo Virou Ruína no Japão",
    metaTitle: "Ilha Hashima (Gunkanjima): a cidade abandonada do Japão | eFuxico",
    metaDescription:
      "A história da Ilha Hashima, ou Gunkanjima, no Japão: mina de carvão submarina, a maior densidade populacional já registrada e o abandono total em 1974.",
    abandonedIn: "20 de abril de 1974",
    location: "Baía de Nagasaki, província de Nagasaki, Japão",
    population: "5.259 habitantes no auge, em 1959",
    status: "Patrimônio Mundial da UNESCO desde 2015, com visitação parcial em passarelas",
    imageUrl: commons("Battle-Ship_Island_Nagasaki_Japan.jpg"),
    imageAlt:
      "Vista da Ilha Hashima, no Japão, com prédios de concreto abandonados cercados por muralha marítima",
    paragraphs: [
      "A Ilha Hashima é um rochedo de apenas 6,3 hectares — pouco mais que seis campos de futebol — a 15 quilômetros de Nagasaki. Em 1887, a Mitsubishi comprou a ilha para explorar carvão submarino de alta qualidade, essencial para a industrialização japonesa. Para abrigar os mineiros, a empresa construiu em 1916 o primeiro prédio de concreto armado de grande porte do Japão, o Bloco 30, e depois cercou toda a ilha com uma muralha de contenção. Vista do mar, a silhueta lembrava o encouraçado Tosa, o que rendeu o apelido Gunkanjima: 'ilha navio de guerra'.",
      "Em 1959, Hashima registrou 5.259 moradores em pouco mais de seis hectares — uma densidade de 83.500 habitantes por quilômetro quadrado, considerada a maior já registrada na história da humanidade. Nove vezes mais densa que a Tóquio atual. A vida acontecia na vertical: escolas, hospital, templo, cinema, salão de pachinko, bares, telhados transformados em hortas e corredores que ligavam blocos inteiros para que ninguém precisasse enfrentar os tufões ao ar livre. Não havia carros, bicicletas ou cemitério — apenas escadas, muitas escadas.",
      "A ilha carrega também um capítulo sombrio. Entre 1930 e 1945, centenas de trabalhadores forçados coreanos e prisioneiros de guerra chineses foram enviados a Hashima e submetidos a jornadas exaustivas em galerias a mais de 600 metros abaixo do nível do mar, com temperaturas superiores a 40 °C. Esse histórico gerou disputas diplomáticas entre Japão e Coreia do Sul durante a candidatura da ilha a Patrimônio Mundial, aprovada em 2015 sob a condição de que a memória dos trabalhadores forçados também fosse apresentada.",
      "Quando o petróleo substituiu o carvão na matriz energética japonesa, a mina se tornou inviável. A Mitsubishi anunciou o fechamento em janeiro de 1974 e, em 20 de abril daquele ano, o último morador embarcou. A ilha ficou fechada por 35 anos até ser reaberta ao turismo em 2009, com acesso restrito a três passarelas de observação, já que os prédios estão em colapso progressivo. Hashima ficou mundialmente conhecida por servir de inspiração ao esconderijo do vilão em 007 Operação Skyfall e por aparecer em documentários sobre cidades abandonadas.",
    ],
    curiosity:
      "Em 1958, quando a televisão ainda era artigo de luxo no Japão, praticamente todos os apartamentos de Hashima já tinham um aparelho — o salário dos mineiros era altíssimo para a época.",
  },
  {
    slug: "bodie-california-cidade-fantasma-corrida-do-ouro",
    number: 3,
    title: "Bodie: A Cidade Fantasma da Corrida do Ouro Preservada em Ruína Congelada",
    metaTitle: "Bodie, Califórnia: a cidade fantasma da corrida do ouro | eFuxico",
    metaDescription:
      "Bodie, na Califórnia, teve 10 mil habitantes, 65 bares e fama de cidade mais violenta do Oeste. Veja como ela virou parque histórico em decadência controlada.",
    abandonedIn: "Declínio a partir de 1880, últimos moradores nos anos 1940",
    location: "Condado de Mono, leste da Serra Nevada, Califórnia, Estados Unidos",
    population: "Cerca de 10.000 habitantes em 1879",
    status: "Parque Histórico Estadual desde 1962, com 110 construções de pé",
    imageUrl: commons("Bodie_September_2016_019.jpg"),
    imageAlt:
      "Casas de madeira desgastadas da cidade fantasma de Bodie, na Califórnia, sob céu azul",
    paragraphs: [
      "Bodie nasceu em 1859, quando o garimpeiro William S. Bodey encontrou ouro no leste da Serra Nevada. Ironicamente, ele morreu congelado em uma nevasca meses depois, sem jamais ver a cidade que levaria seu nome — grafado errado pelo pintor de placas. Por quase duas décadas o lugar não passou de um acampamento minúsculo. Tudo mudou em 1876, quando a Standard Company atingiu um veio riquíssimo. Em três anos, a população saltou para cerca de 10 mil pessoas e Bodie virou a segunda maior cidade da região.",
      "No auge, a cidade tinha 2 mil construções, sete cervejarias, um bairro chinês com centenas de moradores, jornais diários, escola, sindicatos de mineiros e cerca de 65 bares alinhados na rua principal. Bodie ganhou reputação de lugar mais violento do Oeste americano: tiroteios diários, roubos de diligências e um índice de mortes que rendeu a expressão registrada em jornais da época — 'Adeus, Deus, estou indo para Bodie', supostamente escrita no diário de uma menina cuja família se mudaria para lá.",
      "O declínio começou em 1880, quando novas descobertas de ouro em Montana e no Arizona atraíram os mineiros. Em 1882 restavam 3 mil habitantes; em 1910, apenas 698. Dois grandes incêndios selaram o destino da cidade: o de 1892 e, sobretudo, o de 1932, provocado por um menino que brincava com fósforos e destruiu cerca de 90% das construções restantes. A última mina fechou em 1942, por ordem federal, quando o esforço da Segunda Guerra suspendeu a mineração de ouro nos Estados Unidos.",
      "Em 1962, o estado da Califórnia transformou o que sobrou em Bodie State Historic Park, adotando uma política chamada 'decadência controlada' ou arrested decay: nada é restaurado, apenas estabilizado para não desabar. Por isso, as cerca de 110 edificações que restaram permanecem exatamente como estavam quando os últimos moradores partiram — mesas postas, latas nas prateleiras da mercearia, carteiras enfileiradas na escola e caixões na funerária. Cerca de 200 mil visitantes chegam por ano, muitos atraídos pela lenda da 'maldição de Bodie', segundo a qual quem leva uma pedra ou objeto do local atrai azar até devolvê-lo. O parque guarda caixas de itens enviados de volta pelo correio, com cartas de desculpas.",
    ],
    curiosity:
      "A 2.554 metros de altitude, Bodie registra invernos com neve de até 6 metros e temperaturas de -30 °C. Isso ajudou a preservar a madeira das casas por mais de um século.",
  },
  {
    slug: "kolmanskop-namibia-cidade-diamantes-engolida-deserto",
    number: 4,
    title: "Kolmanskop: A Cidade dos Diamantes Sendo Engolida pelo Deserto da Namíbia",
    metaTitle: "Kolmanskop: a cidade abandonada engolida pela areia na Namíbia | eFuxico",
    metaDescription:
      "Kolmanskop enriqueceu com diamantes no deserto do Namibe, teve o primeiro raio-X da África e hoje tem casas inteiras tomadas pela areia. Conheça a história completa.",
    abandonedIn: "Esvaziamento gradual até 1956",
    location: "Deserto do Namibe, próximo a Lüderitz, Namíbia",
    population: "Cerca de 1.300 pessoas nos anos 1920",
    status: "Cidade-museu dentro da Sperrgebiet, área diamantífera restrita",
    imageUrl: commons("Kolmanskop_Ghost_Town.jpg"),
    imageAlt:
      "Cômodo de casa colonial em Kolmanskop, na Namíbia, com areia do deserto cobrindo o piso",
    paragraphs: [
      "Em abril de 1908, o trabalhador ferroviário Zacharias Lewala limpava trilhos no deserto do Namibe quando notou uma pedra brilhante na areia. Ele a entregou ao supervisor alemão August Stauch, que confirmou tratar-se de diamante. A notícia provocou uma corrida frenética: a colônia alemã do Sudoeste Africano declarou toda a região uma Sperrgebiet, ou 'área proibida', e ergueu no meio das dunas uma vila com arquitetura tipicamente bávara, batizada Kolmanskop.",
      "Os diamantes ali eram tão abundantes e superficiais que trabalhadores rastejavam de bruços na areia à noite, recolhendo pedras iluminadas pelo luar. Em pouco mais de uma década, a região respondeu por cerca de 11,7% da produção mundial de diamantes. A riqueza permitiu luxos improváveis em pleno deserto: salão de baile com orquestra vinda da Europa, boliche, teatro, cassino, escola, fábrica de gelo, açougue, usina elétrica própria, bonde e o primeiro aparelho de raio-X do hemisfério sul — usado tanto para diagnósticos quanto para verificar se operários engoliam diamantes.",
      "Cada morador recebia diariamente água doce transportada por navio desde a Cidade do Cabo, a mais de mil quilômetros, e gelo entregue de porta em porta. O consumo per capita de champanhe de Kolmanskop foi, por alguns anos, o mais alto do planeta. Mas a bonança durou pouco: a Primeira Guerra derrubou o mercado, e a descoberta de depósitos muito maiores em Oranjemund, mais ao sul, esvaziou a cidade. A última família saiu em 1956, deixando móveis, banheiras e cortinas para trás.",
      "Sem ninguém para varrer as portas, o deserto retomou o território. Ventos constantes empurraram dunas para dentro das casas, e hoje há salas com areia até a altura das janelas, corredores intransitáveis e papéis de parede coloridos emoldurando montes dourados. Esse contraste transformou Kolmanskop em um dos cenários mais fotografados da África e num destino cobiçado por fotógrafos de arquitetura abandonada. A visitação exige permissão, pois a cidade continua dentro da zona diamantífera restrita, patrulhada até hoje.",
    ],
    curiosity:
      "Zacharias Lewala, o homem que achou o primeiro diamante, nunca recebeu nada pela descoberta. Já August Stauch tornou-se milionário — e morreu falido na Alemanha, em 1947.",
  },
  {
    slug: "craco-italia-vila-medieval-abandonada-deslizamentos",
    number: 5,
    title: "Craco: A Vila Medieval Italiana Abandonada por Deslizamentos e Terremotos",
    metaTitle: "Craco, Itália: a vila medieval abandonada da Basilicata | eFuxico",
    metaDescription:
      "Craco, na Itália, foi abandonada após deslizamentos, enchentes e terremotos. Hoje é cenário de filmes de Hollywood e destino de turismo de ruínas na Basilicata.",
    abandonedIn: "Evacuação principal em 1963, esvaziamento final em 1980",
    location: "Província de Matera, região da Basilicata, sul da Itália",
    population: "Cerca de 2.000 habitantes antes da evacuação",
    status: "Visitação com capacete e guia obrigatórios, na lista de monitoramento do World Monuments Fund",
    imageUrl: commons("Craco_il_paese_fantasma.jpg"),
    imageAlt:
      "Vila medieval abandonada de Craco, na Itália, empoleirada em colina árida com torre normanda",
    paragraphs: [
      "Craco surgiu por volta do ano 540, quando famílias gregas deixaram a costa do golfo de Taranto para fugir de invasões e se instalaram no alto de um penhasco de argila, a 400 metros de altitude. A escolha era estratégica: dali se enxergavam quilômetros de vale, e o acesso íngreme desencorajava ataques. A torre normanda que domina a paisagem foi erguida no século XI, e a vila chegou a ter universidade, quatro praças, quatro igrejas e mosteiros medievais.",
      "Justamente aquilo que protegeu Craco por mil anos acabou condenando a cidade. O solo argiloso do penhasco é instável e sensível à água. A partir de 1892, ondas de emigração levaram cerca de 1.300 moradores para a América do Norte, fugindo da pobreza rural. No século XX, obras mal executadas de água e esgoto infiltraram o terreno e aceleraram o processo de erosão. Em 1963, um grande deslizamento rachou casas e ruas inteiras, e 1.800 pessoas foram transferidas para Craco Peschiera, no vale.",
      "A sequência de desastres não parou. Uma enchente severa em 1972 agravou os danos, e o terremoto de Irpinia, em 23 de novembro de 1980 — que matou quase 2.500 pessoas no sul da Itália —, tornou definitiva a evacuação. A cidade histórica ficou completamente vazia, com móveis, louças e imagens de santos abandonados dentro das casas. Os moradores realocados mantêm até hoje procissões que sobem até a vila velha em datas religiosas, especialmente na festa de San Vincenzo Martire.",
      "Nas últimas décadas, Craco ganhou uma segunda vida como cenário. As ruínas medievais suspensas sobre a paisagem árida da Basilicata apareceram em A Paixão de Cristo, de Mel Gibson, em 007 Quantum of Solace, em Ben-Hur e em produções italianas premiadas. O turismo cinematográfico, somado ao interesse por 'cidades fantasma', trouxe recursos para estabilizar estruturas: desde 2010 a visitação é permitida em trechos delimitados, sempre com capacete de proteção e guia credenciado, já que o penhasco continua se movendo alguns centímetros por ano.",
    ],
    curiosity:
      "Craco integra a lista de monumentos em risco do World Monuments Fund desde 2010 — é uma das poucas cidades inteiras, e não apenas edifícios isolados, a receber essa classificação.",
  },
  {
    slug: "oradour-sur-glane-franca-vila-martir-massacre-1944",
    number: 6,
    title: "Oradour-sur-Glane: A Vila Francesa Mantida em Ruínas como Memorial de Guerra",
    metaTitle: "Oradour-sur-Glane: a vila francesa mantida em ruínas desde 1944 | eFuxico",
    metaDescription:
      "Em 10 de junho de 1944, 643 pessoas foram mortas em Oradour-sur-Glane, na França. De Gaulle ordenou preservar as ruínas intactas para sempre. Entenda a história.",
    abandonedIn: "10 de junho de 1944",
    location: "Departamento de Haute-Vienne, região Nova Aquitânia, França",
    population: "Cerca de 1.500 pessoas na comuna",
    status: "Village martyr preservado por decreto, com centro de memória e entrada gratuita",
    imageUrl: commons("France_Occitanie_87_Oradour-sur-Glane_05.jpg"),
    imageAlt:
      "Rua com paredes em ruínas e carro enferrujado preservados na vila de Oradour-sur-Glane, França",
    paragraphs: [
      "Até a manhã de 10 de junho de 1944, Oradour-sur-Glane era uma vila pacata a 22 quilômetros de Limoges, no centro-oeste da França. Longe das rotas de combate, tinha virado refúgio de famílias que fugiam dos bombardeios em cidades maiores, incluindo crianças espanholas, judeus escondidos e refugiados da Lorena. Havia bonde ligando a vila a Limoges, padaria, cafés, escola, garagem e um restaurante conhecido pelos almoços de domingo.",
      "Naquela tarde, quatro dias após o Dia D, uma companhia da divisão SS Das Reich cercou a vila. Os moradores foram convocados à praça sob o pretexto de verificação de documentos. Os homens foram divididos em grupos e levados a celeiros; mulheres e crianças foram trancadas na igreja. Em poucas horas, 643 pessoas foram mortas — 247 delas crianças —, e a vila foi incendiada. Apenas seis pessoas sobreviveram, entre elas Marguerite Rouffanche, única sobrevivente da igreja, que escapou por uma janela do altar depois de ser baleada.",
      "Após a guerra, o general Charles de Gaulle tomou uma decisão inédita: em vez de reconstruir, determinou que as ruínas fossem preservadas exatamente como estavam, como testemunho permanente. Um novo Oradour foi erguido ao lado, e a vila antiga tornou-se village martyr, classificada como monumento histórico em 1946. Até hoje é possível ver o bonde parado, bicicletas retorcidas, máquinas de costura, panelas nas cozinhas e carros enferrujados no mesmo ponto em que foram abandonados.",
      "O julgamento dos responsáveis, em Bordeaux, em 1953, abriu uma ferida nacional: parte dos soldados envolvidos era formada por alsacianos incorporados à força às tropas alemãs, os chamados malgré-nous. A anistia concedida a eles gerou revolta entre as famílias das vítimas, que devolveram medalhas oficiais e recusaram visitas de autoridades por décadas. Em 2013, Joachim Gauck tornou-se o primeiro presidente alemão a visitar o local, de mãos dadas com François Hollande e com o sobrevivente Robert Hébras. Cerca de 300 mil pessoas visitam a vila todos os anos, sempre em silêncio, como pede a placa na entrada: 'Souviens-toi' — lembre-se.",
    ],
    curiosity:
      "As ruínas exigem obras constantes de estabilização. Desde os anos 2000, o Estado francês investe milhões de euros apenas para impedir que as paredes destruídas desabem por completo.",
  },
  {
    slug: "varosha-chipre-balneario-abandonado-famagusta",
    number: 7,
    title: "Varosha: O Balneário de Luxo do Chipre Abandonado da Noite para o Dia",
    metaTitle: "Varosha, Chipre: o balneário de luxo abandonado em Famagusta | eFuxico",
    metaDescription:
      "Varosha recebia Elizabeth Taylor e Brigitte Bardot até 1974, quando foi cercada por arame farpado e esvaziada. Veja a história e a reabertura parcial desde 2020.",
    abandonedIn: "15 de agosto de 1974",
    location: "Bairro de Famagusta, costa leste do Chipre",
    population: "Cerca de 39.000 moradores e milhares de turistas",
    status: "Área militar fechada desde 1974, com trechos reabertos ao público desde 2020",
    imageUrl: commons("Famagusta-Varosha_2007.JPG"),
    imageAlt:
      "Fileira de hotéis abandonados à beira-mar no bairro de Varosha, em Famagusta, Chipre",
    paragraphs: [
      "Nos anos 1960 e 1970, Varosha era o destino mais badalado do Mediterrâneo oriental. O bairro de Famagusta tinha praia de areia dourada, uma avenida beira-mar tomada por arranha-céus hoteleiros modernos e uma agenda de celebridades que incluía Elizabeth Taylor, Richard Burton, Brigitte Bardot e Raquel Welch. Havia mais de cem hotéis, 60 restaurantes só na rua principal e obras em andamento para dobrar a capacidade turística até o fim da década. O Chipre recebia então quase todo o seu fluxo de turistas por ali.",
      "Em 20 de julho de 1974, tropas turcas desembarcaram na ilha em resposta a um golpe apoiado pela Grécia. Em 15 de agosto, os moradores cipriotas gregos de Varosha fugiram às pressas, deixando comida na mesa, roupas nos varais e carros nas garagens, na certeza de que voltariam em poucos dias. O exército turco cercou o bairro inteiro com arame farpado, chapas metálicas e torres de vigia, proibindo a entrada de qualquer civil. A resolução 550 do Conselho de Segurança da ONU, de 1984, determinou que a área só poderia ser repovoada por seus habitantes originais.",
      "O tempo fez o resto. Sem manutenção, o mar corroeu fachadas, árvores cresceram dentro de saguões de hotéis, o asfalto rachou e tartarugas-marinhas voltaram a desovar em uma praia que passou 46 anos sem banhistas. Fotos aéreas divulgadas ao longo das décadas mostravam manequins ainda em vitrines e concessionárias com carros modelo 1974 cobertos de poeira. Varosha virou símbolo internacional do conflito congelado do Chipre, dividido desde então entre a República de Chipre e a autoproclamada República Turca do Norte do Chipre.",
      "Em outubro de 2020, autoridades cipriotas turcas reabriram um trecho da orla e algumas ruas à visitação, com passarelas, bicicletas de aluguel e cafés na entrada. A medida foi condenada pela ONU e pela União Europeia por contrariar as resoluções vigentes. Hoje, milhares de curiosos caminham diariamente por avenidas onde prédios inteiros permanecem lacrados atrás de telas, num dos cenários mais estranhos do turismo mundial: uma cidade fantasma de concreto moderno, à beira de uma praia perfeita, com banhistas de um lado da cerca e ruínas do outro.",
    ],
    curiosity:
      "Varosha aparece com frequência em listas de 'cidades fantasma mais bem preservadas', mas engenheiros alertam que boa parte dos edifícios está estruturalmente comprometida e precisará ser demolida.",
  },
  {
    slug: "centralia-pensilvania-incendio-subterraneo-carvao",
    number: 8,
    title: "Centralia: A Cidade Americana que Queima por Baixo do Chão Desde 1962",
    metaTitle: "Centralia, EUA: a cidade que queima há mais de 60 anos | eFuxico",
    metaDescription:
      "Em Centralia, na Pensilvânia, um incêndio em mina de carvão queima desde 1962 e pode durar 250 anos. Entenda o desastre que apagou a cidade do mapa dos EUA.",
    abandonedIn: "Desapropriação federal em 1992",
    location: "Condado de Columbia, Pensilvânia, Estados Unidos",
    population: "2.761 habitantes em 1890; menos de 10 hoje",
    status: "CEP cancelado em 2002; incêndio subterrâneo ainda ativo",
    imageUrl: commons("American_Graffiti_Highway_outside_Centralia,_Pennsylvania.jpg"),
    imageAlt:
      "Trecho de rodovia abandonada coberta de grafite perto de Centralia, na Pensilvânia",
    paragraphs: [
      "Centralia foi fundada em 1866 sobre uma das maiores reservas de antracito dos Estados Unidos, o carvão mineral mais puro e mais energético que existe. No auge, a cidade teve cerca de 2.700 moradores, sete igrejas, cinco hotéis, 27 bares, duas escolas e um banco. Como em tantas cidades mineiras da Pensilvânia, o subsolo virou um labirinto de túneis interligados — detalhe que se tornaria decisivo na tragédia.",
      "Em maio de 1962, a prefeitura contratou bombeiros voluntários para queimar o lixo acumulado em um aterro que ocupava a cratera de uma antiga mina a céu aberto, às vésperas do feriado do Memorial Day. O fogo atingiu um veio de carvão exposto no fundo do buraco e desceu pelos túneis. Tentativas de escavação e resfriamento fracassaram, sempre por falta de verba no momento em que teriam funcionado. O incêndio se espalhou silenciosamente sob casas, ruas e cemitérios.",
      "Durante duas décadas, moradores conviveram com fumaça saindo do quintal, monóxido de carbono nos porões e neve derretendo fora de época. O ponto de virada aconteceu em 1981, quando o menino Todd Domboski, de 12 anos, caiu em uma cratera de mais de 40 metros aberta de repente no quintal da avó e só sobreviveu porque se agarrou a uma raiz até ser puxado por um primo. O episódio ganhou repercussão nacional. Em 1984, o Congresso aprovou 42 milhões de dólares para realocação, e a maioria das famílias aceitou a oferta.",
      "Em 1992, o estado desapropriou todas as construções restantes e as demolições apagaram a cidade da paisagem: hoje restam ruas vazias com calçadas de casas inexistentes, hidrantes no meio do mato e o famoso trecho da rodovia 61, rachado pelo calor e coberto de grafite, apelidado de Graffiti Highway. O serviço postal cancelou o CEP local em 2002. Poucos moradores idosos negociaram o direito de permanecer até a morte. Geólogos estimam que o incêndio ainda tem combustível para queimar por até 250 anos, e a história de Centralia inspirou parte da atmosfera dos jogos e filmes de Silent Hill.",
    ],
    curiosity:
      "Existem centenas de incêndios subterrâneos de carvão ativos no mundo. Um deles, em Burning Mountain, na Austrália, queima há aproximadamente 6 mil anos.",
  },
  {
    slug: "kayakoy-turquia-vila-grega-abandonada-troca-populacoes",
    number: 9,
    title: "Kayaköy: A Vila Grega da Turquia Esvaziada por uma Troca de Populações",
    metaTitle: "Kayaköy: a vila fantasma grega abandonada na Turquia | eFuxico",
    metaDescription:
      "Kayaköy, na Turquia, tem 500 casas de pedra vazias desde a troca de populações de 1923 entre gregos e turcos. Conheça a história dessa vila fantasma.",
    abandonedIn: "1923, com a troca populacional greco-turca",
    location: "Província de Muğla, região de Fethiye, sudoeste da Turquia",
    population: "Cerca de 6.500 moradores gregos ortodoxos",
    status: "Museu a céu aberto e 'vila da paz e amizade' declarada pela ONU",
    imageUrl: commons("Ghost_town_Kayakoy_IMGP8857.jpg"),
    imageAlt:
      "Encosta com centenas de casas de pedra sem telhado na vila abandonada de Kayaköy, Turquia",
    paragraphs: [
      "Kayaköy, conhecida em grego como Levissi, foi construída sobre as ruínas da antiga cidade lícia de Karmylassos, no sudoeste da Anatólia. Durante séculos, cristãos ortodoxos de língua grega viveram ali cultivando oliveiras, produzindo cerâmica e comerciando com as vilas turcas muçulmanas vizinhas. Suas casas de pedra foram erguidas em escadaria na encosta, num traçado engenhoso: nenhuma construção bloqueava a vista nem o sol da casa de baixo.",
      "A vila tinha cerca de 500 residências, duas igrejas ortodoxas com mosaicos de seixos no piso, catorze capelas, escolas, fontes públicas e uma economia próspera. Turcos e gregos conviviam em relativa harmonia na região, com festas religiosas frequentadas por ambos os grupos. Tudo mudou com a Guerra Greco-Turca de 1919 a 1922 e o colapso do Império Otomano.",
      "Em 30 de janeiro de 1923, Grécia e Turquia assinaram, sob supervisão da Liga das Nações, a Convenção de Lausanne, que determinou uma troca compulsória de populações baseada em religião, e não em língua ou origem. Cerca de 1,2 milhão de cristãos ortodoxos deixaram a Turquia e aproximadamente 400 mil muçulmanos saíram da Grécia. Os moradores de Levissi embarcaram para a Grécia, e famílias muçulmanas vindas de Thessaloniki foram instaladas na vila. Elas, porém, eram agricultoras de planície e consideraram o solo pedregoso impróprio, além de resistirem a ocupar casas que ainda tinham ícones cristãos nas paredes. Aos poucos, abandonaram o lugar.",
      "O terremoto de Fethiye, em 1957, derrubou telhados e paredes já sem manutenção e selou o destino da vila. Hoje as cerca de 350 estruturas remanescentes formam um dos maiores conjuntos de arquitetura popular grega preservados fora da Grécia. O governo turco transformou o sítio em museu a céu aberto, e a UNESCO chegou a designar Kayaköy como vila da amizade e da paz. Descendentes das famílias exiladas visitam o local todos os anos, e escritores como Louis de Bernières usaram a vila como inspiração — no caso dele, para o romance Pássaros sem Asas.",
    ],
    curiosity:
      "Os moradores de Levissi levaram consigo as chaves de suas casas para a Grécia. Muitas famílias as guardam até hoje, passadas de geração em geração.",
  },
  {
    slug: "plymouth-montserrat-capital-soterrada-vulcao",
    number: 10,
    title: "Plymouth: A Única Capital do Mundo Soterrada por um Vulcão e Ainda Oficial",
    metaTitle: "Plymouth, Montserrat: a capital soterrada por um vulcão | eFuxico",
    metaDescription:
      "Plymouth, em Montserrat, foi enterrada pelo vulcão Soufrière Hills em 1997 e continua sendo capital oficial. Conheça a Pompeia moderna do Caribe.",
    abandonedIn: "Evacuações entre 1995 e 1997",
    location: "Ilha de Montserrat, Pequenas Antilhas, território britânico no Caribe",
    population: "Cerca de 4.000 habitantes",
    status: "Capital oficial de jure, dentro de zona de exclusão vulcânica",
    imageUrl: commons("Plymouth_Montserrat_Heli.jpg"),
    imageAlt:
      "Vista aérea de Plymouth, em Montserrat, com edifícios soterrados por cinzas vulcânicas cinzentas",
    paragraphs: [
      "Plymouth era o coração de Montserrat, pequeno território britânico no Caribe apelidado de 'Ilha Esmeralda' pela vegetação intensa e pela forte herança irlandesa. A cidade concentrava o porto, o aeroporto, o hospital, os tribunais, a sede do governo e cerca de 4 mil moradores. Era um destino turístico discreto e sofisticado, e chegou a abrigar os estúdios AIR, onde bandas como The Rolling Stones, Dire Straits, Elton John e The Police gravaram álbuns nos anos 1980.",
      "O vulcão Soufrière Hills estava adormecido havia séculos quando, em 18 de julho de 1995, começou a expelir cinzas e vapor. A população foi evacuada preventivamente, retornou meses depois e voltou a sair diversas vezes conforme a atividade oscilava. A tragédia veio em 25 de junho de 1997, quando fluxos piroclásticos — avalanches de gás e rocha a mais de 500 °C e centenas de quilômetros por hora — desceram pelos vales. Dezenove pessoas que haviam voltado à zona restrita para cuidar de plantações morreram.",
      "Em agosto de 1997, uma sequência de erupções cobriu Plymouth com camadas de cinzas e lama vulcânica que, em alguns pontos, chegaram a 12 metros de altura, soterrando telhados inteiros e endurecendo como concreto. O aeroporto W. H. Bramble foi destruído, o porto ficou inutilizável e dois terços da ilha se tornaram zona de exclusão permanente. Cerca de dois terços dos 11 mil habitantes de Montserrat emigraram, principalmente para o Reino Unido e Antígua, e nunca voltaram.",
      "O caso de Plymouth é único no mundo: apesar de completamente inabitada, ela continua sendo, formalmente, a capital de Montserrat, o que a torna a única capital abandonada em atividade legal no planeta. O governo funciona em Brades, no norte da ilha, considerado seguro, e um novo aeroporto foi construído em 2005. A antiga capital só pode ser observada de barco, de helicóptero ou de mirantes autorizados, e virou objeto de estudo de vulcanólogos do mundo inteiro, além de atrair viajantes que a chamam de 'Pompeia moderna do Caribe'. O observatório vulcânico da ilha monitora o Soufrière Hills 24 horas por dia — o vulcão segue tecnicamente ativo.",
    ],
    curiosity:
      "A metade norte de Montserrat continua habitada e verde. É possível almoçar em um restaurante à beira-mar e, a poucos quilômetros dali, observar uma capital enterrada sob cinzas.",
  },
];
