export interface BeerSummary {
  readonly slug: string;
  readonly name: string;
  readonly style: string;
  readonly description?: string;
  readonly status: string;
  readonly abv?: string;
  readonly ibu?: string;
  readonly image?: {
    readonly src: string;
    readonly alt: string;
    readonly objectPosition?: string;
  };
}

export const beerCatalogue: readonly BeerSummary[] = [
  {
    slug: 'wheatyboy',
    name: 'Wheaty Boy',
    style: 'American Pale Wheat',
    status: 'NEW BEER - Limited Time',
    abv: '5.9%',
    ibu: '20',
    image: {
      src: '/images/beer/wheatyboy-20261201.webp',
      alt: 'A glass of Wheaty Boy American Pale Wheat',
      objectPosition: 'center',
    },
  },
  {
    slug: 'dunkelbrewski',
    name: 'Dunkel Brewski',
    style: 'Lager - Munich Dunkel',
    status: 'Returning Beer - Limited Time',
    abv: '5.8%',
    ibu: '20',
    image: {
      src: '/images/beer/dunkel-20261203.webp',
      alt: 'A glass of Dunkel Brewski Munich Dunkel Lager',
      objectPosition: 'center',
    },
  },
  {
    slug: 'slightbuzz',
    name: 'Slightbuzz',
    style: 'Light Lager',
    status: 'Available Year Round',
    abv: '4.3%',
    ibu: '10',
    image: {
      src: '/images/beer/slightbuzz-20261124.webp',
      alt: 'A glass of Slightbuzz light lager in front of brewing tanks',
      objectPosition: 'center',
    },
  },
];
