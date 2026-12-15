import { images } from '../../food/assets/images'
type ImageProps = {
  name: string
  alt: string
  className: string
}

export default function NutritionImage({ name, alt, className }: ImageProps) {
  const image = images[name] || new URL(`../assets/${name}`, import.meta.url).href
  return <img src={image} alt={alt} className={className} />
}
