// Kirameki's existing photography, downloaded from the live site and served
// locally from /public/images so it renders reliably (no third-party hotlink).

// Passthrough kept so call sites can stay `wix(MEDIA.x, w, h, name)`.
// Dimensions are advisory only now that assets are pre-sized and local.
export function wix(src: string, _w?: number, _h?: number, _name?: string): string {
  return src;
}

export const MEDIA = {
  heroLandscape: "/images/hero.jpg",
  ootaya: "/images/ootaya.avif",
  astroPark: "/images/astropark.avif",
  blueArt: "/images/blueart.avif",
  kagura: "/images/kagura.avif",
  countryside: "/images/countryside.jpg",
  activity: "/images/activity.avif",
  craft: "/images/craft.avif",
  temple: "/images/temple.avif",
  campervan: "/images/campervan.avif",
  luxury: "/images/luxury.avif",
} as const;
