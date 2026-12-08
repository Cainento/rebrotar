// Todo o texto do site em PT-BR. Para adicionar inglês, crie en.ts com a mesma forma.
export const pt = {
  nav: {
    items: [
      { href: '#ciclo', label: 'O ciclo' },
      { href: '#prototipo', label: 'Protótipo' },
      { href: '#aberto', label: 'Código aberto' },
      { href: '#quem-faz', label: 'Quem faz' },
    ],
    cta: 'Participe',
    menu: 'Menu',
    close: 'Fechar',
  },

  hero: {
    status: 'Protótipo em desenvolvimento · Goianésia–GO',
    titleA: 'O futuro não precisa ser comprado.',
    titleB: 'Ele pode ser construído.',
    lead: 'Rebrotar transforma plástico descartado em sistemas de cultivo hidropônico impressos em 3D, para famílias e hortas comunitárias. Com a comunidade, e com o conhecimento aberto.',
    ctaPrimary: 'Quero participar',
    ctaSecondary: 'Ver como funciona',
    pillars: [
      { k: 'Reciclagem', v: 'transformar resíduos' },
      { k: 'Impressão 3D', v: 'fabricar soluções' },
      { k: 'Hidroponia', v: 'cultivar autonomia' },
    ],
    scroll: 'Role para ver o ciclo',
  },

  problema: {
    eyebrow: 'Por que existimos',
    title: 'Quatro coisas que queremos mudar.',
    items: [
      { n: '01', k: 'Tecnologia parece coisa de poucos.', v: 'Mostrar que fabricação digital se aprende, se adapta e se compartilha, inclusive aqui.' },
      { n: '02', k: 'Plástico bom vai para o lixo.', v: 'Criar rotas locais para separar, preparar e reaproveitar o que tem valor técnico.' },
      { n: '03', k: 'Cultivar comida ainda é difícil.', v: 'Levar sistemas hidropônicos simples e conhecimento de cultivo para famílias e espaços comunitários.' },
      { n: '04', k: 'Boas iniciativas trabalham sozinhas.', v: 'Conectar catadores, makers, famílias, educadores e parceiros numa mesma rede.' },
    ],
  },

  ciclo: {
    eyebrow: 'O ciclo',
    title: 'Do lixo à colheita, e de volta para a comunidade.',
    lead: 'O centro do Rebrotar não é uma máquina. É a relação entre pessoas, materiais, conhecimento e alimento.',
    steps: [
      { k: 'coleta', n: '01', title: 'Coleta e triagem', text: 'Catadores e vizinhos separam o plástico com potencial de reaproveitamento. Eles são parceiros e protagonistas, não fornecedores.' },
      { k: 'preparo', n: '02', title: 'Preparação', text: 'Cada material é identificado pelo tipo, limpo e preparado. Plástico desconhecido não entra: segurança vem antes de volume.' },
      { k: 'fabricacao', n: '03', title: 'Fabricação', text: 'O material certo vira insumo. A impressora 3D constrói as peças camada por camada.' },
      { k: 'cultivo', n: '04', title: 'Cultivo', text: 'Os sistemas são montados com as famílias e hortas comunitárias, e acompanhados de perto.' },
      { k: 'aprendizado', n: '05', title: 'Aprendizado e retorno', text: 'Quem participa aprende, mostra resultados e ajuda a melhorar a próxima versão. E o ciclo recomeça, maior.' },
    ],
  },

  prototipo: {
    eyebrow: 'O protótipo',
    title: 'Começar simples. Aprender rápido.',
    lead: 'Antes de crescer, queremos provar um ciclo pequeno e funcional. Hoje, isso significa desenhar a Torre Rebrotar e testá-la aqui, peça por peça.',
    honesty: {
      label: 'Em desenho',
      text: 'A Torre Rebrotar está sendo desenhada do zero: um projeto próprio, pensado para materiais reciclados e aberto de verdade. Os arquivos serão publicados aqui assim que cada versão for testada.',
    },
    blueprint: {
      title: 'Onde entra o plástico reciclado',
      text: 'Nem todo plástico reciclado pode tocar a água de cultivo. Por isso cada peça da Torre Rebrotar tem uma regra clara.',
      toggleA: 'Plástico reciclado',
      toggleB: 'Material certificado',
      parts: [
        { id: 'topo', label: 'Tampa e aspersor', kind: 'cert' },
        { id: 'modulos', label: 'Módulos de cultivo', kind: 'cert' },
        { id: 'vasos', label: 'Vasos de rede', kind: 'cert' },
        { id: 'estrutura', label: 'Estrutura e suportes', kind: 'rec' },
        { id: 'base', label: 'Tampa da base', kind: 'rec' },
        { id: 'reservatorio', label: 'Reservatório', kind: 'cert' },
      ],
      note: 'Conceito em desenho. As regras finais saem dos testes.',
    },
    measure: {
      title: 'O que vamos medir desde o início',
      items: [
        { k: 'Materiais', v: 'Quilos coletados, tipos identificados, fração aproveitável e rejeito bem destinado.' },
        { k: 'Fabricação', v: 'Peças produzidas, custo por sistema, horas de trabalho, falhas e reparos.' },
        { k: 'Alimento', v: 'Sistemas instalados, quantos seguem funcionando, colheitas e alimento para as famílias.' },
        { k: 'Pessoas', v: 'Participantes, capacitações, benefícios entregues e conhecimento compartilhado.' },
      ],
      empty: 'começa no piloto',
    },
  },

  compromissos: {
    eyebrow: 'Compromissos',
    title: 'Confiança também é infraestrutura.',
    lead: 'O ciclo só é virtuoso se distribui benefícios com clareza e protege quem participa.',
    a: {
      title: 'Catadores como parceiros',
      items: [
        'Reconhecer a experiência e o trabalho de quem coleta.',
        'Explicar em público como o material é pesado, classificado e aproveitado.',
        'Regras claras de participação, benefícios, prazos e entrega dos sistemas.',
        'Benefício social não substitui pagamento justo. O modelo é construído com quem participa.',
        'Capacitação e espaço nas etapas de maior valor, para quem quiser.',
      ],
    },
    b: {
      title: 'Segurança antes de tudo',
      items: [
        'Só materiais identificados e processos controlados. Nada de misturar plásticos desconhecidos.',
        'Reciclado primeiro em estruturas e peças sem contato com água ou nutrientes.',
        'Reservatórios, tubos e o que toca o alimento em material comprovadamente seguro.',
        'Testes de estabilidade, limpeza, sol, resistência e vazamento antes de entregar.',
        'Limitações e cuidados de cada versão sempre documentados.',
      ],
    },
    rule: 'Segurança alimentar, qualidade da água e a integridade de quem participa vêm antes da meta de usar mais reciclado.',
  },

  aberto: {
    eyebrow: 'Código aberto',
    title: 'Se funciona, o conhecimento não fica trancado.',
    lead: 'Tudo o que der certo vai ser publicado para que outras comunidades possam reproduzir, estudar, adaptar e melhorar.',
    files: [
      { k: 'STL · STEP', title: 'Arquivos das peças', v: 'Modelos editáveis, com versões identificadas.' },
      { k: 'BOM', title: 'Lista de materiais', v: 'Especificações, alternativas locais e fornecedores.' },
      { k: 'PDF · VÍDEO', title: 'Guia de montagem', v: 'Passo a passo ilustrado, medidas e ferramentas.' },
      { k: 'LOG', title: 'Diário de testes', v: 'Falhas, melhorias, manutenção e adaptações da comunidade.' },
    ],
    soon: 'Em breve',
    network: {
      title: 'Uma rede, não uma franquia.',
      text: 'No futuro, qualquer território pode criar seu núcleo inspirado no Rebrotar. A marca é um conjunto de princípios e recursos compartilhados, não uma estrutura que controla iniciativas.',
    },
    license: 'Licenças: CERN-OHL-S v2 para o hardware e CC BY-SA 4.0 para a documentação. O código do site é MIT.',
  },

  roadmap: {
    eyebrow: 'Onde estamos',
    title: 'Não confundir crescimento com pressa.',
    steps: [
      { k: 'Ideia', v: 'Visão, princípios e identidade.', state: 'done' },
      { k: 'Protótipo', v: 'Torre Rebrotar em desenho, para ser impressa e testada aqui.', state: 'now' },
      { k: 'Piloto', v: 'Primeiros sistemas com famílias e catadores parceiros.', state: 'next' },
      { k: 'Rede', v: 'Arquivos abertos e novos núcleos em outros territórios.', state: 'later' },
    ],
    now: 'Agora',
  },

  manifesto: {
    eyebrow: 'Manifesto',
    lines: [
      'Acreditamos que tecnologia não deve ser privilégio.',
      'Que recursos podem ganhar novos ciclos.',
      'Que produzir alimento é também produzir autonomia.',
      'E que conhecimento compartilhado transforma comunidades.',
      'Transformamos resíduo em matéria-prima, matéria-prima em ferramenta, e ferramenta em possibilidade.',
      'Não esperamos que um futuro melhor chegue pronto.',
      'Construímos. Peça por peça, semente por semente, comunidade por comunidade.',
    ],
    highlight: ['privilégio', 'novos ciclos', 'autonomia', 'transforma', 'possibilidade', 'Construímos.'],
    close: 'Um futuro que se cultiva, fabrica e compartilha.',
  },

  quem: {
    eyebrow: 'Quem faz',
    title: 'Gente daqui, construindo com gente daqui.',
    people: [
      {
        name: 'Avila Cainan',
        role: 'Idealizador',
        bio: 'Estudante de Engenharia de Software, desenvolvedor full-stack e maker, Avila divide o tempo entre o código, a impressora 3D e os sensores que conecta às coisas. Cresceu se perguntando por que a tecnologia ainda parece coisa de poucos e encontrou na fabricação digital uma resposta: ferramentas que qualquer comunidade pode aprender a construir. No Rebrotar, junta essas peças para transformar plástico descartado em cultivo, com conhecimento aberto e soluções feitas junto com as pessoas que vão usá-las.',
        quote: 'Sonho com um futuro solarpunk, onde tecnologia e natureza crescem juntas. E ele começa com o que a gente constrói hoje.',
        photo: '/fundadores/avila',
        photoPos: '50% 30%', // vertical framing inside the landscape card
        initials: 'AC',
      },
      {
        name: 'Mayra Gabrilly',
        role: 'Cofundadora',
        bio: 'Ativista social e estudante de Desenvolvimento de Sistemas, Mayra é movida pela vontade de transformar realidades. Como segundanista, começou a refletir sobre como a tecnologia, a sustentabilidade e a sociedade poderiam caminhar juntas na construção de um mundo mais inclusivo e acessível. Dessa inquietação surgiu a ideia de unir inovação e responsabilidade social, pensando em soluções que ampliem oportunidades, respeitem as diferenças e tornem a tecnologia uma ferramenta para todos.',
        quote: 'O futuro não deve ser apenas tecnológico, mas também inclusivo, consciente e acessível a todos.',
        photo: '/fundadores/mayra',
        photoPos: '50% 15%',
        initials: 'MG',
      },
    ],
    you: { title: 'Você também pode estar aqui.', text: 'Makers, educadores, catadores, estudantes, vizinhos. O Rebrotar cresce com quem chega.', cta: 'Participe' },
  },

  participe: {
    eyebrow: 'Participe',
    title: 'Escolha por onde entrar.',
    lead: 'Responda em dois minutos. A gente lê tudo e responde pelo contato que você deixar.',
    tabs: [
      {
        id: 'voluntario',
        label: 'Voluntário ou maker',
        short: 'Quero ajudar a construir',
        intro: 'Impressão 3D, hidroponia, educação, comunicação, código ou só vontade de aprender: tem lugar para você.',
        fields: [
          { name: 'nome', label: 'Seu nome', type: 'text', required: true, autocomplete: 'name' },
          { name: 'contato', label: 'WhatsApp ou e-mail', type: 'text', required: true, autocomplete: 'email' },
          { name: 'habilidades', label: 'Como você pode ajudar?', type: 'chips', options: ['Impressão 3D', 'Hidroponia', 'Educação', 'Comunicação', 'Programação', 'Logística', 'Quero aprender'] },
          { name: 'disponibilidade', label: 'Disponibilidade', type: 'select', options: ['Algumas horas por mês', 'Algumas horas por semana', 'Em eventos e oficinas', 'Ainda não sei'] },
          { name: 'mensagem', label: 'Quer contar mais alguma coisa?', type: 'textarea' },
        ],
      },
      {
        id: 'parceiro',
        label: 'Parceiro ou patrocinador',
        short: 'Minha organização quer apoiar',
        intro: 'Empresas, escolas, poder público, ONGs e cooperativas: vamos conversar sobre como somar forças.',
        fields: [
          { name: 'nome', label: 'Seu nome', type: 'text', required: true, autocomplete: 'name' },
          { name: 'organizacao', label: 'Organização', type: 'text', required: true, autocomplete: 'organization' },
          { name: 'contato', label: 'WhatsApp ou e-mail', type: 'text', required: true, autocomplete: 'email' },
          { name: 'apoio', label: 'Tipo de apoio', type: 'chips', options: ['Patrocínio', 'Materiais e equipamentos', 'Espaço', 'Capacitação', 'Coleta e triagem', 'Divulgação'] },
          { name: 'mensagem', label: 'Conte um pouco da ideia', type: 'textarea' },
        ],
      },
      {
        id: 'familias',
        label: 'Famílias e catadores',
        short: 'Quero participar do ciclo',
        intro: 'Para quem quer coletar com a gente ou receber um sistema de cultivo. Pode responder do jeito mais simples.',
        fields: [
          { name: 'nome', label: 'Seu nome', type: 'text', required: true, autocomplete: 'name' },
          { name: 'contato', label: 'Seu WhatsApp', type: 'tel', required: true, autocomplete: 'tel' },
          { name: 'bairro', label: 'Seu bairro', type: 'text', autocomplete: 'address-level3' },
          { name: 'interesse', label: 'Você quer…', type: 'chips', options: ['Coletar e separar plástico', 'Receber um sistema de cultivo', 'Aprender a cultivar', 'As duas coisas'] },
        ],
        whatsapp: 'Prefere conversar? Chame no WhatsApp',
      },
    ],
    consent: 'Concordo que o Rebrotar use esses dados só para falar comigo sobre o projeto.',
    privacy: 'Política de privacidade',
    submit: 'Enviar',
    sending: 'Enviando…',
    success: { title: 'Recebido. Obrigado!', text: 'Uma nova camada no Rebrotar. A gente responde em breve.' },
    missing: 'Falta preencher:',
    consentName: 'a caixa de consentimento',
    requiredNote: 'Campos com * são obrigatórios.',
    error: 'Não conseguimos enviar agora. Tente de novo ou fale com a gente no WhatsApp.',
    fallback: 'Vamos abrir o WhatsApp com a sua mensagem pronta.',
  },

  visite: {
    eyebrow: 'Visite',
    title: 'A oficina fica em Goianésia.',
    text: 'Quer conhecer o protótipo, trazer plástico separado ou conversar sobre uma parceria? Combine uma visita.',
    whatsapp: 'Combinar visita no WhatsApp',
    directions: 'Como chegar',
    loadMap: 'Mostrar mapa',
    mapNote: 'O mapa (OpenStreetMap) só é carregado quando você pedir.',
    mapLabel: 'Mapa da oficina do Rebrotar em Goianésia',
    email: 'E-mail',
  },

  footer: {
    tagline: 'Cultivando novas possibilidades.',
    made: 'Feito em Goianésia, com código aberto.',
    brand: 'Manual da marca',
    privacy: 'Privacidade',
    top: 'Voltar ao topo',
  },
} as const;

export type Copy = typeof pt;
