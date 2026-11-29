import { beerCatalogue } from '../../beers';

export const homeContent = {
  heroEyebrow: 'Shelbyville, Kentucky Craft Beer',
  heroTitle: 'Make your Last Stop a memorable one.',
  heroDescription:
    'A distinctive brewery experience belongs here. This placeholder-ready introduction will be replaced with the brewery’s actual voice, story, and location.',
  heroImage: {
    src: '/images/home/atmosphere-20261124.webp',
    alt: 'Colorful artwork displayed inside Last Stop Brewing',
  },
  introduction:
    "Discover Last Stop Brewing, Shelbyville, Kentucky\’s only microbrewery, where craft beer, small-batch brewing, and a welcoming taproom atmosphere come together. Whether you're a craft beer enthusiast or simply looking for a relaxed place to enjoy something different, Last Stop Brewing offers a local stop worth adding to your Shelbyville experience.",
  beers: beerCatalogue,
  atmosphereImage: {
    src: '/images/home/food_20261128.webp',
    alt: 'Food served at Last Stop Brewing',
  },
} as const;
