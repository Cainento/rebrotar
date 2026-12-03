// Every project fact the site shows lives here. Items marked TODO are placeholders.
export const SITE = {
  name: 'Rebrotar',
  tagline: 'Cultivando novas possibilidades',
  description:
    'Rebrotar transforma resíduos plásticos em sistemas hidropônicos impressos em 3D, com e para a comunidade de Goianésia–GO.',
  // public address: the Vercel URL until a domain is registered (override with SITE_URL at build time)
  url: (import.meta.env.SITE_URL as string | undefined) ?? 'https://rebrotar-mauve.vercel.app',
  locale: 'pt-BR',

  contact: {
    whatsapp: '5562986209799', // project contact (presented as "Rebrotar")
    whatsappMessage: 'Olá, Rebrotar! Vim pelo site e quero saber mais.',
    email: '', // project inbox, e.g. 'contato@rebrotar.org.br'; email links appear only once set
  },

  address: {
    street: 'Rua da Amora, nº 85',
    district: 'Nova Fiica II',
    city: 'Goianésia',
    state: 'GO',
    country: 'Brasil',
    // workshop location (WGS84), used by the OpenStreetMap map and the directions link
    lat: -15.303128284945963,
    lng: -49.13108341970794,
  },

  social: {
    // TODO: register handles
    instagram: '', // e.g. 'https://instagram.com/rebrotar' once registered
    handle: '@rebrotar',
  },


  forms: { web3formsKey: 'dcb052ad-76ef-4de7-b841-702eb9314d8a' }, // Web3Forms access key (public by design; delivers to the inbox it was created with)
} as const;

export const whatsappLink = (message: string = SITE.contact.whatsappMessage) =>
  `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(message)}`;
