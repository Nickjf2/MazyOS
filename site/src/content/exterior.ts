// Conteúdo da landing /brasileiros-no-exterior.
//
// Separado do layout de propósito: alterar texto aqui não exige mexer em JSX.
//
// Revisão da Dra. Flávia aplicada em 07/12/2026 (PDF "Considerações site").
// O texto desta página é dela — não reescrever por estilo. Saíram nessa
// revisão: a coluna "costuma exigir providência presencial", o bloco de
// destaque sobre o prazo da procuração, a lista de documentos e a faixa de
// CTA final (repetia a seção de contato).
//
// Regras que valem para todo este arquivo:
//  - O escritório atua no ordenamento jurídico brasileiro. Em nenhum lugar
//    afirmar consultoria sobre legislação estrangeira.
//  - Nada de promessa de resultado, prazo ou garantia (Provimento 205/2021).
//  - Não afirmar que todo procedimento se resolve remotamente.

export const exterior = {
  hero: {
    eyebrow: "Brasileiros no exterior",
    h1: "Mora no exterior e precisa de assistência jurídica no Brasil?",
    subtitulo:
      "O escritório Flávia Machado Advogados Associados atende brasileiros residentes fora do país em demandas relacionadas à legislação brasileira, com orientação e acompanhamento a distância.",
    microcopy:
      "Atendimento por videochamada, WhatsApp e e-mail. Escritório em Juiz de Fora, Minas Gerais.",
    ctaPrincipal: "Falar com o escritório",
    ctaSecundario: "Ver as áreas de atuação",
  },

  apresentacao: {
    titulo:
      "Mesmo residindo no exterior, seus vínculos jurídicos com o Brasil permanecem",
    paragrafos: [
      "Mudar de país não significa deixar para trás todas as questões jurídicas que envolvem o Brasil. Imóveis, patrimônio, heranças, empresas, contratos e relações familiares continuam exigindo atenção, mesmo quando você está a milhares de quilômetros de distância.",
      "Inventários que precisam ser conduzidos, imóveis que necessitam de regularização, divórcios e partilhas pendentes, questões patrimoniais e outras demandas podem exigir providências jurídicas no Brasil. Adiar essas soluções pode gerar custos, dificuldades e consequências que se tornam mais complexas com o passar do tempo.",
      "Com assessoria jurídica adequada, muitas dessas questões podem ser resolvidas sem a necessidade de retornar ao Brasil. Nosso escritório oferece atendimento e acompanhamento jurídico a brasileiros residentes no exterior, conduzindo as demandas perante órgãos, instituições e tribunais brasileiros, conforme as particularidades de cada caso.",
    ],
    fecho:
      "Você cuida da sua vida no exterior. Nós cuidamos das suas questões jurídicas no Brasil.",
  },

  areasHeader: {
    eyebrow: "Áreas de atuação",
    titulo:
      "Soluções jurídicas para quem vive no exterior e mantém interesses no Brasil",
    subtitulo:
      "Atendimento jurídico dedicado a brasileiros residentes fora do país, com atuação em questões patrimoniais, familiares e sucessórias regidas pela legislação brasileira.",
  },

  /**
   * Áreas. O campo "href" só é preenchido quando existe uma página no site
   * tratando do assunto — link para página inexistente é pior que link nenhum.
   */
  areas: [
    {
      icone: "ScrollText",
      titulo: "Inventários e heranças",
      texto:
        "Assessoria jurídica em inventários judiciais e extrajudiciais envolvendo bens deixados no Brasil, mesmo quando os herdeiros residem no exterior. Atuação na partilha de bens, regularização de imóveis, levantamento de patrimônio, sobrepartilha e planejamento sucessório para quem possui bens ou familiares no Brasil.",
      href: "/areas/inventario",
      hrefLabel: "Ver a página de Inventário e Sucessões",
    },
    {
      icone: "HeartHandshake",
      titulo: "Divórcio e Direito de Família",
      texto:
        "Assessoria em divórcios de brasileiros residentes no exterior, dissolução de união estável e partilha de bens localizados no Brasil. Atuação em questões envolvendo guarda, convivência e pensão alimentícia, além de orientação para reconhecimento, homologação e averbação de decisões estrangeiras, quando necessárias.",
      href: "/areas/direito-de-familia",
      hrefLabel: "Ver a página de Direito de Família",
    },
    {
      icone: "Home",
      titulo: "Imóveis e patrimônio no Brasil",
      texto:
        "Assessoria jurídica para administrar, proteger e regularizar seu patrimônio no Brasil, mesmo à distância. Atuação em regularização documental e registral de imóveis, contratos de compra e venda, transferência de propriedade, questões condominiais, conflitos entre coproprietários e providências necessárias para negociação de bens.",
    },
    {
      icone: "FileSignature",
      titulo: "Procurações e representação no Brasil",
      texto:
        "Orientação e elaboração de procurações e instrumentos de representação para que você possa resolver questões no Brasil sem precisar estar fisicamente presente. Assessoria quanto aos requisitos de validade dos documentos emitidos no exterior, apostilamento, legalização consular e representação perante cartórios, órgãos públicos e instituições, conforme as exigências de cada procedimento.",
    },
  ],

  /** Chamada logo abaixo dos cards de área, pedida na revisão. */
  chamadaAreas: {
    titulo:
      "Está no exterior e precisa resolver uma questão jurídica no Brasil?",
    paragrafos: [
      "Não deixe que a distância dificulte a proteção dos seus direitos e do seu patrimônio.",
      "Nossa equipe oferece atendimento personalizado, orientação jurídica e acompanhamento das providências necessárias no Brasil, com comunicação clara e suporte em todas as etapas do procedimento.",
    ],
    fecho: "Fale com nossa equipe e explique sua situação.",
    ctaLabel: "Falar com o escritório",
    microcopy: "Atendimento on-line para brasileiros residentes no exterior.",
  },

  limites: {
    titulo: "O que pode ser resolvido à distância",
    subtitulo: "O que geralmente pode ser resolvido sem viajar",
    itens: [
      "Acompanhamento de processos judiciais em andamento",
      "Condução de inventários por advogado ou procurador devidamente constituído, observados os requisitos legais",
      "Divórcios consensuais, quando atendidos os requisitos legais",
      "Solicitação e obtenção de documentos e certidões no Brasil",
      "Assinatura eletrônica de documentos, quando juridicamente admitida",
      "Reuniões, consultas e acompanhamento jurídico por videoconferência e meios digitais",
    ],
    nota:
      "As possibilidades de atendimento à distância variam conforme a natureza do procedimento e as exigências legais de cada caso. Por isso, antes de iniciar qualquer providência, nossa equipe analisa a situação, identifica os documentos necessários e orienta sobre os procedimentos que podem ser realizados remotamente e aqueles que eventualmente exigem comparecimento presencial.",
  },

  etapas: [
    {
      titulo: "Contato inicial",
      texto:
        "Você apresenta sua situação por WhatsApp. Não é necessário reunir todos os documentos ou conhecer os procedimentos jurídicos neste primeiro momento.",
    },
    {
      titulo: "Análise da situação",
      texto:
        "Nossa equipe avalia as informações apresentadas, identifica as particularidades do caso e verifica quais providências podem ser adotadas no Brasil, inclusive aquelas que podem ser realizadas sem a sua presença física.",
    },
    {
      titulo: "Contratação e organização dos documentos",
      texto:
        "Após a definição dos serviços, formalizamos a contratação e orientamos sobre os documentos necessários, procurações e demais providências para dar início à atuação jurídica.",
    },
    {
      titulo: "Atuação e acompanhamento jurídico",
      texto:
        "Conduzimos as medidas judiciais ou extrajudiciais contratadas no Brasil, acompanhando cada etapa e mantendo você informado sobre o andamento, as providências realizadas e os próximos passos.",
    },
  ],

  sobre: {
    paragrafos: [
      "Com sede física em Juiz de Fora, Minas Gerais, o escritório Flávia Machado Advogados Associados possui mais de 30 anos de experiência na advocacia, com atuação em diferentes áreas do Direito e acompanhamento de demandas em todo o território nacional.",
      "Nossa equipe oferece assessoria jurídica a brasileiros residentes no exterior que precisam resolver questões patrimoniais, familiares, sucessórias e outras demandas submetidas à legislação brasileira.",
      "Aliamos experiência, atendimento personalizado e acompanhamento próximo de cada caso, com comunicação clara e atuação responsável em todas as etapas do trabalho.",
    ],
    fecho:
      "Mesmo a milhares de quilômetros de distância, você pode contar com uma equipe jurídica no Brasil para cuidar dos seus interesses.",
  },

  faqs: [
    {
      q: "Posso contratar um advogado no Brasil mesmo morando no exterior?",
      a: "Sim. Você pode contratar um advogado regularmente inscrito na OAB para representar seus interesses em questões jurídicas no Brasil, mesmo residindo em outro país. O atendimento, a orientação e o acompanhamento podem ser realizados por meios digitais, e a representação será formalizada conforme as exigências de cada procedimento.",
    },
    {
      q: "Quais questões jurídicas posso resolver com o escritório estando no exterior?",
      a: "O escritório atua em demandas relacionadas à legislação brasileira, especialmente inventários e heranças, divórcios e questões de Direito de Família, regularização de imóveis, questões patrimoniais, contratos e representação perante órgãos e instituições no Brasil. Cada situação é analisada individualmente para identificar as medidas jurídicas adequadas.",
    },
    {
      q: "Preciso viajar ao Brasil para resolver minha questão jurídica?",
      a: "Não necessariamente. Muitos procedimentos judiciais e extrajudiciais podem ser conduzidos por advogado constituído, sem a necessidade de comparecimento pessoal do cliente. Em algumas situações, porém, pode ser necessário emitir uma procuração, apresentar documentos específicos ou cumprir alguma formalidade presencial. Nossa equipe orienta sobre essas exigências desde o início.",
    },
    {
      q: "É possível realizar um inventário no Brasil se os herdeiros moram no exterior?",
      a: "Sim. A residência dos herdeiros em outro país não impede, por si só, a realização do inventário no Brasil. Dependendo das características do caso e do cumprimento dos requisitos legais, o procedimento poderá ser judicial ou extrajudicial. No inventário em cartório, herdeiros capazes podem ser representados por procuração pública com poderes especiais. A modalidade adequada depende da composição do patrimônio, da situação dos herdeiros e das particularidades da sucessão.",
    },
    {
      q: "Como funciona o divórcio no Brasil para quem mora no exterior?",
      a: "O divórcio pode ser realizado no Brasil mesmo quando um ou ambos os cônjuges residem fora do país. Havendo consenso e preenchidos os requisitos legais, poderá ser realizado por escritura pública em cartório, inclusive mediante representação por procuração pública com poderes especiais. Quando existe divergência entre os cônjuges, o procedimento deverá ser conduzido judicialmente. A análise considera também questões envolvendo filhos, guarda, convivência, alimentos e partilha de bens.",
    },
    {
      q: "Quais documentos preciso apresentar para iniciar o atendimento?",
      a: "Os documentos variam conforme a demanda. Em uma análise inicial, podem ser solicitados documento de identificação, CPF, comprovante de residência no exterior, certidões de nascimento, casamento ou óbito, documentos dos bens situados no Brasil, procurações existentes e informações sobre processos em andamento. Não é necessário reunir toda a documentação antes do primeiro contato. Nossa equipe orientará sobre o que realmente será necessário para o seu caso.",
    },
    {
      q: "Como funciona o atendimento e a comunicação com o escritório?",
      a: "O primeiro contato pode ser realizado por WhatsApp ou videoconferência. As reuniões são agendadas considerando, sempre que possível, a diferença de fuso horário entre o Brasil e o país de residência do cliente. Durante a condução da demanda, mantemos a comunicação pelos canais acordados, com informações sobre providências realizadas, movimentações relevantes e próximos passos.",
    },
  ],

  contato: {
    eyebrow: "Entre em contato",
    titulo: "Tem uma questão jurídica no Brasil? Estamos aqui para ajudar",
    paragrafos: [
      "Morar no exterior não precisa ser um obstáculo para resolver suas questões jurídicas no Brasil.",
      "Conte à nossa equipe o que você precisa resolver. Vamos analisar sua situação e orientar sobre as possibilidades, os procedimentos necessários e os próximos passos.",
    ],
    fecho:
      "Atendimento jurídico on-line para brasileiros residentes no exterior.",
  },
} as const;
