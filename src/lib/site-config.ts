export const siteConfig = {
  name: "Ψητά Κοτόπουλα ΠΕΤΡΟΣ",
  shortName: "ΠΕΤΡΟΣ",
  tagline: "Αυθεντική γεύση από το 1975, στον Νέο Κόσμο!",
  description:
    "Ψητά κοτόπουλα Πέτρος στον Νέο Κόσμο Αθηνών. Αυθεντική γεύση από το 1975 με μυστικό λεμονάτο και τη μοναδική Σως Πέτρος. Τηλεφωνικές παραγγελίες και delivery.",
  url: "https://petros-kotopoula.gr",
  locale: "el_GR",
  foundedYear: 1975,
  address: {
    street: "Ρουμπέση 77",
    neighborhood: "Νέος Κόσμος",
    city: "Αθήνα",
    postalCode: "117 44",
    country: "GR",
    full: "Ρουμπέση 77, Νέος Κόσμος, Αθήνα",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=%CE%A1%CE%BF%CF%85%CE%BC%CF%80%CE%AD%CF%83%CE%B7+77+%CE%9D%CE%AD%CE%BF%CF%82+%CE%9A%CF%8C%CF%83%CE%BC%CE%BF%CF%82+%CE%91%CE%B8%CE%AE%CE%BD%CE%B1",
  },
  phones: [
    { display: "210 901 0335", tel: "+302109010335" },
    { display: "210 901 6609", tel: "+302109016609" },
  ],
  email: "info@petros-kotopoula.gr",
  hours: {
    display: "Καθημερινά 12:00 – 24:00",
    opens: "12:00",
    closes: "24:00",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  social: {
    facebookUrl: "", // placeholder until official URL is provided
    instagramUrl: "", // placeholder until official URL is provided
  },
  delivery: {
    efoodUrl: "", // placeholder — set real store URL when available
    woltUrl: "", // placeholder — set real store URL when available
    boxUrl: "", // placeholder — set real store URL when available
  },
  nav: [
    { href: "/#home", label: "Αρχική", id: "home" },
    { href: "/#istoria", label: "Η Ιστορία μας", id: "istoria" },
    { href: "/#katalogos", label: "Ο Κατάλογος", id: "katalogos" },
    { href: "/#sos-petros", label: "Η Σως Πέτρος", id: "sos-petros" },
    { href: "/#epikoinonia", label: "Επικοινωνία", id: "epikoinonia" },
  ],
  history: {
    title: "Η Ιστορία μας",
    subtitle:
      "Μια παράδοση που ξεκίνησε το 1975 και συνεχίζει να γράφει ιστορία.",
    paragraphs: [
      "Κάποιες γεύσεις δεν χρειάζονται συστάσεις. Χρειάζονται μόνο μια μπουκιά για να τις θυμάσαι.",
      "Η δική μας ιστορία ξεκίνησε το 1975, με μια ψησταριά στα κάρβουνα, πολλή αγάπη για το καλό φαγητό και μια απλή φιλοσοφία: η ποιότητα βρίσκεται στις λεπτομέρειες.",
      "Από την πρώτη ημέρα μέχρι σήμερα, κρατάμε ζωντανή την ίδια παράδοση. Επιλέγουμε το σωστό ψήσιμο, φροντίζουμε κάθε κοτόπουλο με μεράκι και διατηρούμε το μυστικό λεμονάτο που αποτελεί αναπόσπαστο κομμάτι της γεύσης μας.",
      "Δεν χρησιμοποιούμε συντομεύσεις. Το κοτόπουλο ψήνεται αργά στα κάρβουνα, μέχρι να αποκτήσει τη χαρακτηριστική χρυσαφένια κρούστα εξωτερικά και να παραμείνει ζουμερό και απολαυστικό εσωτερικά.",
      "Σήμερα, η τρίτη γενιά συνεχίζει την πορεία που ξεκίνησε πριν από τόσα χρόνια, διατηρώντας τις αξίες της οικογένειας και προσφέροντας καθημερινά στη γειτονιά γεύσεις που έχουν τη δική τους ταυτότητα.",
      "Για εμάς, ο Πέτρος δεν είναι απλώς ένα όνομα. Είναι μια παράδοση που περνά από γενιά σε γενιά, ένα τραπέζι γεμάτο γεύση και μια υπόσχεση ποιότητας που κρατά από το 1975.",
      "Το μυστικό μας; Η παράδοση δεν αλλάζει. Η αγάπη για τη γεύση παραμένει ίδια.",
    ],
    lemonato: {
      title: "Το μυστικό λεμονάτο",
      text: "Μια ξεχωριστή οικογενειακή συνταγή που συνοδεύει την ιστορία μας και δίνει στο κοτόπουλο τη χαρακτηριστική του γεύση.",
    },
    sauce: {
      title: "Η Σως Πέτρος",
      text: "Το ξεχωριστό μας συνοδευτικό, που έχει γίνει μέρος της γευστικής ταυτότητας του Πέτρος.",
    },
  },
} as const;

export type MenuCategoryId =
  | "kotopoula"
  | "merides"
  | "synodeftika"
  | "sos-petros";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  placeholder: true;
};

export type MenuCategory = {
  id: MenuCategoryId;
  title: string;
  href: string;
  image: string;
  alt: string;
  items: MenuItem[];
};

/** Placeholder menu data for presentation only — not real prices/products. */
export const menuCategories: MenuCategory[] = [
  {
    id: "kotopoula",
    title: "Κοτόπουλα",
    href: "/katalogos/kotopoula",
    image: "/images/menu-kotopoula.jpg",
    alt: "Ψητά κοτόπουλα Πέτρος",
    items: [
      {
        id: "k1",
        name: "Ολόκληρο κοτόπουλο",
        description: "Κλασικό ψητό κοτόπουλο με λεμονάτο — placeholder",
        price: "—",
        placeholder: true,
      },
      {
        id: "k2",
        name: "Μισό κοτόπουλο",
        description: "Ίδια συνταγή, μισή μερίδα — placeholder",
        price: "—",
        placeholder: true,
      },
    ],
  },
  {
    id: "merides",
    title: "Μερίδες",
    href: "/katalogos/merides",
    image: "/images/menu-merides.jpg",
    alt: "Μερίδες ψητού κοτόπουλου",
    items: [
      {
        id: "m1",
        name: "Μερίδα κοτόπουλο",
        description: "Με πατάτες και σαλάτα — placeholder",
        price: "—",
        placeholder: true,
      },
    ],
  },
  {
    id: "synodeftika",
    title: "Συνοδευτικά",
    href: "/katalogos/synodeftika",
    image: "/images/menu-sides.jpg",
    alt: "Συνοδευτικά πιάτα",
    items: [
      {
        id: "s1",
        name: "Πατάτες φούρνου",
        description: "Παραδοσιακές — placeholder",
        price: "—",
        placeholder: true,
      },
      {
        id: "s2",
        name: "Χωριάτικη σαλάτα",
        description: "Φρέσκα υλικά — placeholder",
        price: "—",
        placeholder: true,
      },
    ],
  },
  {
    id: "sos-petros",
    title: "Σως Πέτρος",
    href: "/katalogos/sos-petros",
    image: "/images/menu-sauce.jpg",
    alt: "Η Σως Πέτρος",
    items: [
      {
        id: "sp1",
        name: "Σως Πέτρος",
        description: "Το ξεχωριστό συνοδευτικό — placeholder",
        price: "—",
        placeholder: true,
      },
    ],
  },
];

export function getMenuCategory(id: string): MenuCategory | undefined {
  return menuCategories.find((c) => c.id === id);
}
