import NutritionImage from '../NutritionImage'
import type { GuidePhoto } from '../../types/nutrition'

type Props = {
  photos: GuidePhoto[]
}

function PhotoStrip({ photos }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm">
      {photos.map((photo) => (
        <div key={photo.id} className="relative rounded-lg overflow-hidden h-52 group">
          <NutritionImage
            name={photo.image}
            alt={photo.caption}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/20 to-transparent flex items-end p-space-md">
            <span className="text-label-lg text-on-primary">{photo.caption}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PhotoStrip
