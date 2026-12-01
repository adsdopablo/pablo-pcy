/**
 * "Explore Rio" cards. Text lives in the dictionaries under `explore.places[id]`.
 * Images: only real, correctly licensed photos of the exact place (see IMAGE_CREDITS.md).
 * When `image` is null the card is rendered as a text card.
 * Positioning (2026-12): all of Rio first; places near the house are a complement.
 */
export type DestinationId =
  | "copacabana"
  | "cristo"
  | "paoDeAcucar"
  | "lapa"
  | "tijuca"
  | "pnmNovaIguacu"
  | "tingua"
  | "gericino"
  | "beijaflor";

export type Destination = {
  id: DestinationId;
  group: "classic" | "nature" | "local";
  image: null | { src: string; width: number; height: number; credit: string; license: string; sourceUrl: string; position?: string };
  link?: string;
};

export const destinations: Destination[] = [
  { id: "copacabana", group: "classic", image: { src: "/images/destinations/copacabana.jpg", width: 1200, height: 800, credit: "Wilfredor", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Copacabana,_Rio_de_Janeiro,_Brazil.jpg" } },
  { id: "cristo", group: "classic", image: { src: "/images/destinations/cristo.jpg", width: 800, height: 1200, credit: "Arne Müseler", license: "CC BY-SA 3.0 DE", sourceUrl: "https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer_-_Cristo_Redentor.jpg", position: "50% 15%" } },
  { id: "paoDeAcucar", group: "classic", image: { src: "/images/destinations/pao-de-acucar.jpg", width: 1200, height: 800, credit: "Wilfredor", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sugarloaf_Cable_Car_viewed_from_Rio_de_Janeiro,_Brazil.jpg" } },
  { id: "lapa", group: "classic", image: { src: "/images/destinations/lapa.jpg", width: 1200, height: 800, credit: "MTur Destinos", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:BrunaPrado_Arcos_da_Lapa_Bonde_Rio_de_Janeiro_RJ_(40254895114).jpg" } },
  { id: "tijuca", group: "nature", image: { src: "/images/destinations/tijuca.jpg", width: 675, height: 1200, credit: "Vinícius Fiorani", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Cachoeira_na_Floresta_da_Tijuca.jpg" } },
  {
    id: "pnmNovaIguacu",
    group: "nature",
    image: { src: "/images/destinations/pnm-nova-iguacu.jpg", width: 1200, height: 800, credit: "Sergio Ramoz", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Parque_Natural_Municipal_de_Nova_Igua%C3%A7u_01.jpg" },
    link: "https://www.novaiguacu.rj.gov.br/semam/parquenatural/",
  },
  { id: "tingua", group: "nature", image: null, link: "https://www.turismo.rj.gov.br/cidades/nova-iguacu/" },
  { id: "gericino", group: "local", image: { src: "/images/destinations/gericino.jpg", width: 1200, height: 869, credit: "Bruno J Gomes", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Parque_Natural_do_Gericin%C3%B3.jpg" } },
  { id: "beijaflor", group: "local", image: { src: "/images/destinations/beija-flor.jpg", width: 1200, height: 850, credit: "Wallace Menezes", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Beija-Flor_de_Nil%C3%B3polis_-_Carnaval_2017_(55052835861).jpg" } },
];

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
