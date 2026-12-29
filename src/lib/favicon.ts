import { toPath, type Outline } from './shapes'

/** Keeps the browser tab's icon in step with the slime. */
export function setFavicon({ points, eyes: { x, y, gap, size } }: Outline): void {
  const eye = (side: number): string => `<ellipse cx="${x + side * gap * 1.15}" cy="${y}" rx="${6 * size}" ry="${10 * size}" fill="#111"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 2 100 100"><path fill="#5bb5e8" d="${toPath(points)}"/>${eye(-1)}${eye(1)}</svg>`
  document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(svg)}`)
}
