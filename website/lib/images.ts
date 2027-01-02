/** Illustration of the powder or crystals. Sizes are in the file names. */
export const materialImg = (slug: string) => ({
  src: `/images/materials/${slug}-800.webp`,
  srcSet: [400, 800, 1200].map((w) => `/images/materials/${slug}-${w}.webp ${w}w`).join(", "),
  width: 1200,
  height: 900,
})

/** The two illustrative scenes used on general pages. */
export const scenes = {
  laboratory: { src: "/images/site/laboratory-1000.webp", srcSet: "/images/site/laboratory-600.webp 600w, /images/site/laboratory-1000.webp 1000w", width: 1000, height: 893, alt: "Two analysts at work in a laboratory, one of them weighing a white powder" },
  warehouse: { src: "/images/site/warehouse-1400.webp", srcSet: "/images/site/warehouse-800.webp 800w, /images/site/warehouse-1400.webp 1400w", width: 1400, height: 833, alt: "Drums on pallets in a warehouse, with shipping containers outside" },
}

/** Line drawing. The small set has heavier lines and larger letters, for tables and lists. */
export const structureImg = (slug: string, small = false) => `/structures/${small ? "small/" : ""}${slug}.svg`
export const shareImg = (name: string) => `/images/share/${name}.jpg`
