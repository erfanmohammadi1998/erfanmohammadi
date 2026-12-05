import manifest from '../data/responsive-images.json'

export function responsiveImage(src, sizes) {
  const image=manifest[src]
  if(!image)return {src}
  const preferred=image.variants.find(v=>v.width>=640)||image.variants.at(-1)
  const candidates=[...image.variants]
  if(!candidates.some(v=>v.width===image.width))candidates.push({src,width:image.width})
  return {src:preferred?.src||src,srcSet:candidates.map(v=>`${v.src} ${v.width}w`).join(', '),sizes}
}
