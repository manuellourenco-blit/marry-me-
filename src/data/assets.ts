export const MEDIA_ASSETS = {
  sunriseHero: '/src/assets/images/sunrise_hero_coastal_1797701843089.jpg',
  sunriseFloral: '/src/assets/images/sunrise_floral_table_1797701845139.jpg',
  heroLisbon: '/src/assets/images/hero_lisbon_proposal_1797699116516.jpg',
  monserrateSintra: '/src/assets/images/venue_monserrate_sintra_1797699115810.jpg',
  cascaisBeach: '/src/assets/images/venue_cascais_beach_1797699115170.jpg',
  palaceDinner: '/src/assets/images/package_palace_dinner_1797699115850.jpg',
  storyRooftop: '/src/assets/images/story_rooftop_couple_1797699118307.jpg',
  founderAnastasiia: '/src/assets/images/founder_anastasiia_editorial_1797699117503.jpg',
  yachtLisbon: '/src/assets/images/yacht_lisbon_tagus_1797700552152.jpg',
  queluzGarden: '/src/assets/images/queluz_palace_garden_1797700552803.jpg',
  azenhasSunset: '/src/assets/images/azenhas_do_mar_sunset_1797700553380.jpg',
  reelVertical: '/src/assets/images/reel_vertical_proposal_1797700553790.jpg',
} as const;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;
