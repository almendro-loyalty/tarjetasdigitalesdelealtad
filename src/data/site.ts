export const SITE = 'https://tarjetasdigitalesdelealtad.com';
export const DOMINIO = 'tarjetasdigitalesdelealtad.com';
export const NOMBRE = 'Cartera Flaca';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia | recomienda. ruta: slug de la página («home» para «/»; en rutas anidadas, el último tramo).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '').split('/').pop() || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia' | 'recomienda', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=tarjetasdigitalesdelealtad.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/guardar-tarjetas-de-lealtad-en-el-celular/', label: 'Guárdalas' },
  { href: '/tarjeta-de-lealtad-en-iphone/', label: 'iPhone' },
  { href: '/tarjeta-de-lealtad-en-android/', label: 'Android' },
  { href: '/pasar-tarjeta-de-plastico-al-celular/', label: 'Vacía tu cartera' },
];

export const GUIAS = [
  { href: '/guardar-tarjetas-de-lealtad-en-el-celular/', t: 'Guardar tarjetas de lealtad en el celular', d: 'Los 3 pasos para sacar tus tarjetas de la cartera, sin importar tu teléfono.' },
  { href: '/pasar-tarjeta-de-plastico-al-celular/', t: 'Pasar tu tarjeta de plástico al celular', d: 'La herramienta: anota tus tarjetas y te decimos qué hacer con cada una.' },
  { href: '/tarjeta-de-lealtad-en-iphone/', t: 'Tarjeta de lealtad en iPhone', d: 'Cómo agregarla al Wallet, mostrarla en caja y borrarla cuando ya no la uses.' },
  { href: '/tarjeta-de-lealtad-en-android/', t: 'Tarjeta de lealtad en Android', d: 'Guardarla en la billetera del teléfono o escanear el código de la tuya.' },
  { href: '/emitir-tarjeta-de-lealtad-para-mi-negocio/', t: 'Pídele tu tarjeta en el celular a tu negocio favorito', d: 'Si tu café de siempre sigue con tarjeta de papel: qué decirle, el mensaje listo para mandarle y qué gana su negocio.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hola@${DOMINIO}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
