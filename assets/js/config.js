/* ==========================================================================
   YADEA RECREIO · configuração da unidade
   --------------------------------------------------------------------------
   ÚNICO lugar onde moram os dados desta loja. O HTML, o app.js e o build
   (tools/gerar-seo.js) leem daqui. Para criar outra unidade,
   este é o primeiro arquivo a trocar — ver README, "Nova unidade".

   Fonte: formulário de briefing preenchido pela loja (04/12/2026). A loja
   ainda não tem site nem domínio: o endereço do site é, por ora, o da
   prévia no GitHub Pages. O site foi copiado do de Itapetininga (workspace
   yadea-itapetininga), com a mesma vitrine, preços e eventos de campanha.
   ========================================================================== */

window.YADEA_CONFIG = {
  /* Identidade desta unidade. `id` entra no nome do repositório e no carimbo
     dos arquivos gerados; `cidade` vai no JSON-LD. `no` e `noCompleto` são o
     lugar já com a preposição ("no Recreio", "em Botafogo"), para os textos
     não dizerem "em Rio de Janeiro"; `regiao` também ("do Recreio … e região"). */
  unidade: {
    id: 'recreio',
    cidade: 'Rio de Janeiro',
    uf: 'RJ',
    no: 'no Recreio',
    noCompleto: 'no Recreio dos Bandeirantes, Rio de Janeiro/RJ',
    regiao: 'do Recreio dos Bandeirantes e região',
  },

  /* Endereço público do site. Canonical, og:image, sitemap e JSON-LD saem
     daqui. SEM DOMÍNIO AINDA (06/12/2026): por ora, o da prévia. Quando a loja
     tiver domínio, trocar aqui, nos moldes (fonte/) e no robots.txt (README,
     "Domínio"). */
  site: {
    url: 'https://designconverte.github.io/yadea-recreio-preview/',
    dominio: 'designconverte.github.io/yadea-recreio-preview',
    // Página institucional (gerada pelo build).
    paginaConcessionaria: 'concessionaria-yadea-recreio/',
  },

  marca: {
    nome: 'YADEA Recreio',
    nomeLoja: 'YADEA Recreio',
    // Como no formulário da loja (lá, em caixa alta); aqui em caixa normal.
    razaoSocial: 'Real Eletric Mobilidade Eletrica Urbana LTDA',
    cnpj: '65.409.684/0001-25',
    /* A loja ainda não mandou a assinatura local (logo com o nome da loja), e
       o styleguide proíbe recriá-la em texto: por ora, o logo YADEA do
       styleguide, sem a linha da loja (README, pendências). */
    logoNegativo: 'assets/img/brand/logo-yadea-negativo.svg',
    logoPositivo: 'assets/img/brand/logo-yadea-positivo.svg',
  },

  /* Vendas e assistência: o mesmo número no formulário da loja.
     `numero` é só para exibição; `e164` é o que entra no link do WhatsApp
     (api.whatsapp.com/send: ver render.js). */
  whatsapp: {
    numero: '(21) 96752-2034',
    e164: '5521967522034',
  },
  assistencia: {
    numero: '(21) 96752-2034',
    e164: '5521967522034',
  },
  telefone: '+55 21 96752-2034',

  /* Formas de pagamento da loja. O FAQ ("Quais são as formas de pagamento")
     responde exatamente esta lista, nada além. Por ora, o padrão das outras
     lojas YADEA (Pix, parcelamento no cartão de crédito e financiamento):
     CONFIRMAR com a loja (README, pendências).
     `naoAceitas`: o build (gerar-seo.js) para se alguma delas aparecer em
     qualquer página ou no llms.txt. */
  pagamento: {
    formas: ['Pix', 'parcelamento no cartão de crédito', 'financiamento'],
    naoAceitas: ['consórcio', 'carteira digital'],
  },

  endereco: {
    logradouro: 'Av. das Américas, 17485',
    complemento: '',
    bairro: 'Recreio dos Bandeirantes',
    cidade: 'Rio de Janeiro',
    uf: 'RJ',
    // O formulário da loja não trouxe o CEP; este é o da faixa da Av. das Américas (17485, lado ímpar) nos Correios (ViaCEP, 06/12/2026).
    cep: '22790-701',
    // Campos vazios (bairro, CEP) somem do texto, sem deixar vírgula sobrando.
    get completo() {
      return [
        [this.logradouro, this.complemento].filter(Boolean).join(', '),
        [this.bairro, `${this.cidade} - ${this.uf}`].filter(Boolean).join(', '),
        this.cep,
      ].filter(Boolean).join(' · ');
    },
    // Usado no link "traçar rota" e no mapa.
    get busca() {
      return ['YADEA Recreio', this.logradouro, this.complemento, this.bairro, `${this.cidade} - ${this.uf}`, this.cep].filter(Boolean).join(', ');
    },
  },

  /* Horários: o formulário da loja não trouxe. Com `confirmado` false, o
     rodapé mostra "consulte pelo WhatsApp" e o JSON-LD fica sem horário, em
     vez de um horário que pode estar errado (README, pendências). */
  horarios: {
    confirmado: false,
    vendas: '',
    assistencia: '',
    json: [],
  },

  /* Instagram do formulário da loja. Preenchido, o ícone aparece no header,
     no menu e no rodapé; vazio, some (nada de link para "#"). */
  redes: {
    instagram: 'https://www.instagram.com/yadea.recreio/',
    instagramUsuario: '@yadea.recreio',
  },

  /* ── Medição: nenhuma ainda (06/12/2026) ─────────────────────────────
     Sem GA4, Google Ads nem Pixel da Meta: os `data-ga4`, `data-aw` e
     `data-meta-pixel` dos moldes estão vazios. Quando a loja mandar os IDs,
     é preencher os moldes (README, pendências). Nunca usar o GTM nem os IDs
     de outra loja. */
  medicao: null,

  /* ── Comunicado de segurança ──────────────────────────────────────────
     Aviso discreto de "único site oficial" + lista de domínios não
     reconhecidos. Nenhum domínio falso relatado: fica DESLIGADO. */
  alertaSeguranca: {
    ativo: false,
    versao: '2026-12-06',
    siteOficial: '',
    dominiosNaoReconhecidos: [],
    atrasoMs: 2500,
    reexibirAposDias: 7,
  },

  /* Mensagens pré-preenchidas. Regra do styleguide: toda mensagem começa com
     "Olá! Vim pelo site…" — é como a equipe reconhece o lead que veio do
     site. `prefixoMensagem` garante isso até para mensagem nova escrita sem
     ele (render.js). `{modelo}`, `{cor}` e `{categoria}` são trocados no clique. */
  prefixoMensagem: 'Olá! Vim pelo site',
  mensagens: {
    geral: 'Olá! Vim pelo site e gostaria de saber mais sobre os modelos e condições especiais da YADEA Recreio.',
    modelo: 'Olá! Vim pelo site e gostaria de saber mais sobre o modelo {modelo}.',
    modeloCor: 'Olá! Vim pelo site e gostaria de saber mais sobre o modelo {modelo} na cor {cor}.',
    testRideGeral: 'Olá! Vim pelo site e gostaria de agendar um test ride na YADEA Recreio.',
    testRideModelo: 'Olá! Vim pelo site e gostaria de agendar um test ride do modelo {modelo}.',
    testRideModeloCor: 'Olá! Vim pelo site e gostaria de agendar um test ride do modelo {modelo} na cor {cor}.',
    assistencia: 'Olá! Vim pelo site e gostaria de falar com a assistência técnica da YADEA Recreio.',
    categoria: 'Olá! Vim pelo site e gostaria de ver as opções de {categoria} da YADEA Recreio.',
    orientacao: 'Olá! Vim pelo site e gostaria de uma orientação para escolher o modelo ideal para o meu trajeto.',
    confirmarOficial: 'Olá! Vim pelo site e quero confirmar se estou falando com o atendimento oficial da YADEA Recreio.',
    // Botão do hero da campanha (Black November, até a data do catalogo.js).
    black: 'Olá! Vim pelo site e quero aproveitar a Black November YADEA (Owin / DT3).',
    // Botão do hero da Christmas Sale (evento de Natal, catalogo.js → YADEA_EVENTOS).
    natal: 'Olá! Vim pelo site e quero aproveitar a YADEA Christmas Sale (Owin / DT3).',
  },
};
