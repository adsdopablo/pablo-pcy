/**
 * Regional attractions. Text lives in the dictionaries under `explore.places[id]`.
 * Images: only real, correctly licensed photos of the exact place (see IMAGE_CREDITS.md).
 * When `image` is null the card is rendered as a text card.
 */
export type Destination = {
  id: "gericino" | "beijaflor" | "pnmNovaIguacu" | "tingua" | "xerem" | "taquara" | "museu";
  image: null | { src: string; width: number; height: number; credit: string; license: string; sourceUrl: string };
  /** Official / reliable page for more info (optional). */
  link?: string;
};

export const destinations: Destination[] = [
  {
    id: "gericino",
    image: { src: "/images/destinations/gericino.jpg", width: 1200, height: 869, credit: "Bruno J Gomes", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Parque_Natural_do_Gericin%C3%B3.jpg" },
  },
  {
    id: "beijaflor",
    image: { src: "/images/destinations/beija-flor.jpg", width: 1200, height: 850, credit: "Wallace Menezes", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Beija-Flor_de_Nil%C3%B3polis_-_Carnaval_2017_(55052835861).jpg" },
  },
  {
    id: "pnmNovaIguacu",
    image: { src: "/images/destinations/pnm-nova-iguacu.jpg", width: 1200, height: 800, credit: "Sergio Ramoz", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Parque_Natural_Municipal_de_Nova_Igua%C3%A7u_01.jpg" },
    link: "https://www.novaiguacu.rj.gov.br/semam/parquenatural/",
  },
  { id: "tingua", image: null, link: "https://www.turismo.rj.gov.br/cidades/nova-iguacu/" },
  {
    id: "xerem",
    image: { src: "/images/destinations/xerem.jpg", width: 1200, height: 1600, credit: "Nathan Josef", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Cachoeira_xer%C3%A9m.jpg" },
    link: "https://www.sescrio.org.br/noticias/turismo-social/baixada-verde-um-convite-ao-turismo-de-aventura/",
  },
  {
    id: "taquara",
    image: { src: "/images/destinations/taquara.jpg", width: 1200, height: 800, credit: "Filipo Tardim", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Po%C3%A7o_da_Baleia.JPG" },
  },
  { id: "museu", image: null, link: "https://cecierj.edu.br/divulgacao-cientifica/museu-ciencia-e-vida/sobre/" },
];

/** Hero image: Parque Natural do Gericinó, Nilópolis (same licensed photo). */
export const heroImage = destinations[0].image!;

/**
 * Public reference points for the map (approximate, rounded coordinates).
 * The host's home is NEVER shown. Labels live in dictionary `location.points`.
 */
export const mapPoints = [
  { id: "nilopolisCenter", lat: -22.8075, lng: -43.414, home: true },
  { id: "nilopolisStation", lat: -22.808, lng: -43.418 },
  { id: "gericino", lat: -22.822, lng: -43.42 },
  { id: "novaIguacu", lat: -22.756, lng: -43.46 },
  { id: "tingua", lat: -22.6, lng: -43.43 },
  { id: "central", lat: -22.904, lng: -43.19 },
  { id: "copacabana", lat: -22.971, lng: -43.182 },
  { id: "ipanema", lat: -22.984, lng: -43.205 },
] as const;

export type MapPointId = (typeof mapPoints)[number]["id"];
