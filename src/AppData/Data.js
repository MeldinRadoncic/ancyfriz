import React from 'react';
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp, FaPhone } from 'react-icons/fa';

// One data file for the site. Every page and component reads its content from here.
// Content is in Bosnian; the browser translates it for visitors.

// ---------- Contact: change contact details here only ----------
export const ContactData = {
  phone: '+387 62 741-146',
  phoneHref: 'tel:+38762741146',
  email: 'ancyfriz005@gmail.com',
  street: 'Paromlinska 33',
  district: 'Dolac Malta',
  city: 'Sarajevo 71000',
  country: 'Bosna i Hercegovina',
  address: 'Paromlinska 33, 71000 Sarajevo',
  instagram: 'https://www.instagram.com/ancyfriz',
  facebook: 'https://www.facebook.com/ancyfriz',
  contactPage: '/kontakt',
  mapsEmbedSrc: 'https://maps.google.com/maps?q=Paromlinska+33,+71000+Sarajevo&output=embed',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Paromlinska+33+Sarajevo',
  hours: [
    { days: 'Pon – Sub', time: '9:00 – 18:00' },
    { days: 'Nedjelja', time: '10:00 – 14:00' },
    { days: 'Utorak', time: 'Zatvoreno' },
  ],
};

// ---------- Navigation: the navbar and the footer both read this list ----------
export const NavbarData = [
  { id: 1, label: 'Početna', to: '/' },
  { id: 2, label: 'O nama', to: '/onama' },
  { id: 3, label: 'Usluge', to: '/usluge' },
  { id: 4, label: 'Galerija', to: '/galerija' },
  { id: 5, label: 'Kontakt', to: '/kontakt' },
];

// ---------- Social media ----------
const socialIconSize = 32;

export const SocialMediaData = [
  {
    id: 1,
    icon: <FaFacebook size={socialIconSize} />,
    link: 'https://www.facebook.com/people/AncyFriz-frizerski-studio/100088513466883/',
    title: 'Facebook',
  },
  {
    id: 2,
    icon: <FaInstagram size={socialIconSize} />,
    link: 'https://www.instagram.com/ancyfriz_frizerski_studio/',
    title: 'Instagram',
  },
  {
    id: 3,
    icon: <FaTiktok size={socialIconSize} />,
    link: 'https://www.tiktok.com/@ancyfriz',
    title: 'TikTok',
  },
  {
    id: 4,
    icon: <FaWhatsapp size={socialIconSize} />,
    link: 'https://wa.me/38762741146',
    title: 'WhatsApp',
  },
  {
    id: 5,
    icon: <FaPhone size={socialIconSize} />,
    link: 'tel:+38762741146',
    title: 'Pozovite nas',
  },
];

// ---------- Footer text (contact and hours come from ContactData and NavbarData) ----------
export const FooterData = {
  brand: 'Ancy Friz',
  tagline: 'Frizerski salon u Sarajevu za žene i muškarce. Savjetujemo prije svake usluge.',
  visitTitle: 'Posjetite nas',
  hoursTitle: 'Radno vrijeme',
  quickLinksTitle: 'Brze veze',
  phoneLabel: 'Telefon',
  emailLabel: 'Email',
  quickLinks: NavbarData.slice(0, 4),
};

// ---------- Homepage content ----------
export const ServicesData = [
  {
    id: 1,
    icon: 'cut',
    title: 'Šišanje za žene i muškarce',
    text: 'Precizan rez koji prati vaš stil, tip kose i način na koji je nosite svakog dana. Prvo savjetujemo, pa tek onda šišamo.',
  },
  {
    id: 2,
    icon: 'tint',
    title: 'Balayage',
    text: 'Moderna tehnika farbanja za prirodan, osunčani izgled i meke prijelaze boja.',
  },
  {
    id: 3,
    icon: 'brush',
    title: 'Farbanje',
    text: 'Profesionalno farbanje premium bojama, nijansa prilagođena vašem tenu i tipu kose.',
  },
  {
    id: 4,
    icon: 'sun',
    title: 'Pramenovi',
    text: 'Pramenovi koji daju volumen i dimenziju, za svjež i moderan izgled.',
  },
  {
    id: 5,
    icon: 'male',
    title: 'Muško šišanje',
    text: 'Precizno muško šišanje koje prati najnovije trendove i odgovara vašoj ličnosti.',
  },
  {
    id: 6,
    icon: 'beard',
    title: 'Farbanje brade',
    text: 'Prirodna nijansa za bradu koja ističe vaš stil i daje uredan, atraktivan izgled.',
  },
];

export const GalleryData = [
  { id: 1, src: '/images/landing/ancy-friz-zenska-precizna-frizura-salon-sarajevo.webp', alt: 'Žena s modernom frizurom, ruke u kosi, u salonu Ancy Friz', caption: 'Moderni rez' },
  { id: 2, src: '/images/landing/ancy-friz-musko-sisanje-sarajevo.webp', alt: 'Muško šišanje u salonu Ancy Friz u Sarajevu', caption: 'Muško šišanje' },
  { id: 3, src: '/images/landing/ancy-friz-kratki-zenski-rez.webp', alt: 'Kratki ženski rez u salonu Ancy Friz', caption: 'Kratki rez' },
  { id: 4, src: '/images/landing/ancy-friz-dugi-zenski-rez-prirodni-slojevi.webp', alt: 'Dugi ženski rez s prirodnim slojevima', caption: 'Prirodni slojevi' },
  { id: 5, src: '/images/landing/ancy-friz-zenska-frizura-meki-slojevi.webp', alt: 'Ženska frizura s mekim slojevima i sjajem', caption: 'Meki slojevi' },
];

export const HeroImageData = {
  src: '/images/landing/ancy-friz-zenski-dugi-slojeviti-rez.webp',
  width: 1000,
  height: 1501,
};

export const ProductsData = [
  {
    id: 1,
    title: 'Milk Shake Incredible Milk 12 Effects',
    img: '/images/products/01-milkshake-incredible-milk-12-effects.webp',
    alt: 'Milk Shake Incredible Milk 12 Effects – njega za kosu bez ispiranja, 150 ml',
    description: 'Njega bez ispiranja za sve tipove kose, s proteinima mlijeka i ekstraktima voća. Štiti od UV zračenja i toplote, olakšava raščešljavanje i daje sjaj.',
  },
  {
    id: 2,
    title: 'Milk Shake Energizing Blend',
    img: '/images/products/02-milkshake-energizing-blend-set.webp',
    alt: 'Milk Shake Energizing Blend – šampon, regenerator i tretman za vlasište za gušću kosu',
    description: 'Linija za finu i tanku kosu: šampon, regenerator i tretman za vlasište. Šampon i regenerator sadrže ekstrakte ruzmarina i žalfije, a tretman hidrolizirane proteine riže.',
  },
  {
    id: 3,
    title: 'Milk Shake Integrity Repairing Hair',
    img: '/images/products/03-milkshake-integrity-repairing-hair.webp',
    alt: 'Milk Shake Integrity Repairing Hair – koncentrisani tretman za obnovu kose u ampulama',
    description: 'Koncentrirani proteinski tretman u ampulama za oštećenu i hemijski tretiranu kosu. Obnavlja strukturu, jača vlas i ostavlja kosu mekanom i sjajnom.',
  },
  {
    id: 4,
    title: 'Jean Paul Myne Thermo Repair Top Up',
    img: '/images/products/04-jean-paul-myne-thermo-repair-top-up.webp',
    alt: 'Jean Paul Myne Thermo Repair Top Up – serum za obnovu kose oštećene toplotom',
    description: 'Serum za kosu oštećenu toplotom i hemijskim tretmanima. Hrani i jača kosu, daje glatkoću i sjaj, a sadrži vitamine B3, B5 i E te ceramide.',
  },
  {
    id: 5,
    title: 'Jean Paul Myne Thermo Repair Fantasy Hair',
    img: '/images/products/05-jean-paul-myne-thermo-repair-fantasy-hair.webp',
    alt: 'Jean Paul Myne Thermo Repair Fantasy Hair – njega za kosu u ampulama',
    description: 'Thermo Repair njega za oštećenu kosu iz Jean Paul Myne linije. Ampule s Top Up serumom pomažu u obnovi, glatkoći i sjaju kose.',
  },
  {
    id: 6,
    title: 'Milk Shake Integrity & Strength',
    img: '/images/products/06-milkshake-integrity-strength-set.webp',
    alt: 'Milk Shake Integrity & Strength – šampon, regenerator i maska za oštećenu kosu',
    description: 'Njega za oštećenu kosu: šampon i regenerator za svakodnevno korištenje, uz hranjivu masku. Sadrže organski murumuru i ekstrakt amaranta.',
  },
  {
    id: 7,
    title: 'Milk Shake Integrity & Strength Intensive Treatment',
    img: '/images/products/07-milkshake-integrity-strength-intensive-treatment.webp',
    alt: 'Milk Shake Integrity & Strength Intensive Treatment – intenzivna nutritivna maska za oštećenu kosu, 200 ml',
    description: 'Intenzivna hranjiva maska za oštećenu kosu. Vraća snagu, mekoću i elastičnost, a nanosi se na vlažnu kosu, ostavi 3–5 minuta i ispere.',
  },
  {
    id: 8,
    title: 'Milk Shake Creative',
    img: '/images/products/08-milkshake-creative-permanent-colour.webp',
    alt: 'Milk Shake Creative – profesionalna trajna boja za kosu sa kondicionirajućim efektom, 100 ml',
    description: 'Profesionalna trajna boja za kosu sa kondicionirajućim efektom, bez parabena. Sadrži proteine mlijeka, med i sunčokretovo ulje te UV filter.',
  },
  {
    id: 9,
    title: 'Milk Shake Smoothies',
    img: '/images/products/09-milkshake-smoothies-semi-permanent-colour.webp',
    alt: 'Milk Shake Smoothies – poluttrajna boja za kosu bez amonijaka, 100 ml',
    description: 'Profesionalna poluttrajna boja bez amonijaka, s kremastom teksturom i kondicionirajućim efektom. Osvježava boju i pomaže u prikrivanju prvih sijedih vlasi.',
  },
  {
    id: 10,
    title: 'Milk Shake Whipped Cream',
    img: '/images/products/10-milkshake-whipped-cream-leave-in-foam.webp',
    alt: 'Milk Shake Whipped Cream – njega za kosu u obliku pjene bez ispiranja, 200 ml',
    description: 'Njega bez ispiranja u obliku kremaste pjene za sve tipove kose. Sadrži proteine mlijeka, hidrira i zaglađuje vlas kose.',
  },
];

export const TestimonialsData = [
  {
    id: 1,
    name: 'Melisa S.',
    title: 'Izvrsna usluga',
    description: 'Anida ima zlatne ruke! Svaka usluga koju sam dobila bila je savršena. Ambijent je prijatan i opuštajući, osjećala sam se kao kod kuće. Preporučujem je svakome tko traži stručnjaka za frizure. Sigurno se vraćam ponovo!',
    stars: 5,
  },
  {
    id: 2,
    name: 'Adisa M.',
    title: 'Profesionalnost i stručnost',
    description: 'Anida je pravi profesionalac u svom poslu! Usluga je bila vrhunska, a njen pristup svakom klijentu je nevjerojatan. Ambijent salona je vrlo ugodan, savršeno za opuštanje. Osjećala sam se potpuno sigurno i zadovoljno. Definitivno ću se vratiti!',
    stars: 5,
  },
  {
    id: 3,
    name: 'Admir N.',
    title: 'Preporučujem bez razmišljanja',
    description: 'Od trenutka kad sam kročio u salon, znao sam da sam na pravom mjestu. Anida je vrlo pažljiva i predana svom poslu. Moj novi look je nevjerojatan, a cijeli proces je bio ugodan. Ambijent salona je top, sve je moderno i opuštajuće. Svakako ću ponovo doći!',
    stars: 5,
  },
];

// ---------- Site text: UI labels and copy (not contact details) ----------
export const SiteText = {
  nav: {
    menu: 'Glavni meni',
    open: 'Otvori meni',
    close: 'Zatvori meni',
    book: 'Zakaži termin',
  },

  hero: {
    eyebrow: 'Frizerski salon · Sarajevo',
    title1: 'Precizno šišanje',
    title2: 'za žene i muškarce',
    lead: 'Pažljivo savjetovanje, precizan rez i njega koja traje. Svaka frizura prilagođena je vašem licu i načinu života.',
    cta: 'Zakaži termin',
    call: 'Pozovi nas',
    alt: 'Žena s dugom, uvijenom frizurom u salonu Ancy Friz u Sarajevu',
    chipTitle: 'Savjetovanje prije svake usluge',
    chipText: 'Svaki rez počinje razgovorom',
  },

  location: {
    eyebrow: 'Lokacija',
    title: 'Posjetite nas',
    lead: 'Nalazimo se u srcu Dolac Malte. Svratite na konsultaciju ili nas pozovite prije dolaska.',
    addressTitle: 'Adresa',
    contactTitle: 'Kontakt',
    hoursTitle: 'Radno vrijeme',
    phoneLabel: 'Telefon',
    emailLabel: 'Email',
    mapsCta: 'Otvori u mapama',
    mapTitle: 'Karta: lokacija salona Ancy Friz u Sarajevu',
    mapsAria: 'Otvori adresu salona u Google mapama (otvara se u novom prozoru)',
  },

  marquee: ['Šišanje', 'Balayage', 'Farbanje', 'Pramenovi', 'Svečane frizure', 'Njega kose'],

  services: {
    eyebrow: 'Usluge',
    title: 'Šta radimo, za koga i kako',
    lead: 'Šišanje, farbanje i svečane frizure za žene i muškarce, uz savjetovanje prije svake usluge.',
    cta: 'Zakaži termin',
  },

  commitment: {
    eyebrow: 'Kako radimo',
    title: 'Savjetujemo prije nego što šišamo',
    lead: 'Svaki termin počinje razgovorom. Zato rezultat izgleda kao da je nastao za vas.',
    cta: 'Zakaži konsultaciju',
    steps: [
      { title: 'Konsultacija', text: 'Razgovaramo o vašem stilu, tipu kose i održavanju kod kuće.' },
      { title: 'Precizan rez', text: 'Biramo tehniku i oblik koji odgovaraju vašem licu.' },
      { title: 'Njega nakon', text: 'Pokazujemo kako održati rezultat i koje proizvode koristiti.' },
    ],
  },

  gallery: {
    eyebrow: 'Galerija',
    title: 'Stvarni radovi',
    lead: 'Frizure koje smo napravili za naše klijentice i klijente.',
    cta: 'Pogledaj više na Instagramu',
    ctaAria: 'Ancy Friz na Instagramu (otvara se u novom prozoru)',
  },

  products: {
    eyebrow: 'Proizvodi',
    title: 'Proizvodi koje koristimo',
    lead: 'Njegujemo kosu profesionalnim proizvodima, a zatim vam pokažemo kako da njegu nastavite kod kuće.',
    cta: 'Pitaj za preporuku',
  },

  founder: {
    eyebrow: 'O nama',
    title: 'Ja sam Anida',
    quote: 'Svaki rez radim lično, jer dobra frizura je ona koja dobro pristaje životu koji živite.',
    name: 'Anida Imamović',
    role: 'Vlasnica i frizerka',
    cta: 'Upoznaj moj rad',
    alt: 'Anida Imamović, vlasnica frizerskog salona Ancy Friz u Sarajevu',
  },

  testimonials: {
    eyebrow: 'Recenzije',
    title: 'Šta kažu naše klijentice i klijenti',
    stars: 'Ocjena: 5 od 5 zvjezdica',
  },

  cta: {
    eyebrow: 'Vaš naredni termin',
    title: 'Zakažite termin još danas',
    lead: 'Javite nam se telefonom ili preko kontakt forme. Odgovaramo brzo i pomažemo da izaberete termin.',
    book: 'Zakaži termin',
    call: 'Pozovi nas',
    phoneAria: 'Pozovite salon Ancy Friz',
  },

  carousel: {
    prev: 'Prethodni',
    next: 'Sljedeći',
    pause: 'Zaustavi automatsko izmjenjivanje',
    play: 'Pokreni automatsko izmjenjivanje',
  },
};

// ---------- Photo zoom window labels (shared by every page with a lightbox) ----------
export const LightboxText = {
  close: 'Zatvori',
  prev: 'Prethodna fotografija',
  next: 'Sljedeća fotografija',
};

// ---------- Privacy policy text (used only by the privacy policy page) ----------
export const PrivacyPolicyData = {
  intro: 'Ovo je politika privatnosti web stranice',
  effectiveDate: '11/12/2026',
  sections: [
    {
      title: '1. Prikupljanje ličnih podataka',
      paragraphs: ['Naša web stranica, Ancy Friz, prikuplja određene lične podatke putem kontakt forme na web stranici. Ovi podaci uključuju:'],
      items: ['Ime', 'Email adresa', 'Broj telefona', 'Korisničko pitanje ili komentar'],
    },
    {
      title: '2. Svrha prikupljanja podataka',
      paragraphs: ['Prikupljeni lični podaci koriste se isključivo za slanje odgovora na korisničke upite i poboljšanje kvaliteta naše web stranice putem Google Analytics-a.'],
    },
    {
      title: '3. Korištenje i dijeljenje podataka',
      paragraphs: ['Svi prikupljeni lični podaci tretirat će se kao povjerljivi i neće biti dijeljeni s trećim stranama bez izričitog pristanka korisnika. Podaci se koriste samo za potrebe odgovaranja na upite i analize web stranice.'],
    },
    {
      title: '4. Zaštita podataka',
      paragraphs: ['Osiguravamo da su lični podaci korisnika zaštićeni od neovlaštenog pristupa i zloupotrebe. Podaci iz kontakt forme šalju se putem sigurne veze (HTTPS) i sigurno se pohranjuju.'],
    },
    {
      title: '5. Kolačići',
      paragraphs: ['Naša web stranica može koristiti kolačiće za poboljšanje korisničkog iskustva i analizu prometa. Korisnici mogu upravljati postavkama kolačića u svojim preglednicima.'],
    },
    {
      title: '6. Korisnička prava',
      paragraphs: ['Korisnici imaju pravo pristupa, ispravke i brisanja svojih ličnih podataka. Također imaju pravo prigovora na obradu tih podataka.'],
    },
    {
      title: '7. Kontakt',
      paragraphs: ['Za pitanja ili ostvarivanje prava vezanih za privatnost, korisnici se mogu obratiti vlasnici salona Ancy Friz na broj telefona ili putem emaila:'],
      showContact: true,
    },
  ],
};
