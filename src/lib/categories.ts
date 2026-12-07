/** The three scenes (doors) plus Brand, which covers South African and general identity work. */
export const scenes = ['coffee', 'games', 'music'] as const;
export const categories = [...scenes, 'brand'] as const;
export type Scene = (typeof scenes)[number];
export type Category = (typeof categories)[number];

/** Design system: circle = coffee, square = games, triangle = music. Brand uses the aperture ring. */
export const categoryShape: Record<Category, 'circle' | 'square' | 'triangle' | 'ring'> = {
  coffee: 'circle',
  games: 'square',
  music: 'triangle',
  brand: 'ring',
};

/** Where "Want one like this?" on a case study points. */
export const categoryKit: Record<Category, { label: string; href: string }> = {
  coffee: { label: 'See the Roaster Kit', href: '/coffee/' },
  games: { label: 'See the Steam Page Kit', href: '/games/' },
  music: { label: 'See the Band Identity Kit', href: '/music/' },
  brand: { label: 'See local packages', href: '/south-africa/' },
};
