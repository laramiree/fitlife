import Icon from '../../components/ui/Icon'
import type { Food } from '../types/catalog'
import FoodCard from './FoodCard'
const groups = [
  {
    category: 'Fruits',
    icon: 'nutrition',
    title: 'Vibrant Fruits',
    info: 'Rich in antioxidants, essential vitamins, natural hydration, and digestive polyphenols.',
    label: '4 Core Selections',
    color: 'w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center',
  },
  {
    category: 'Vegetables',
    icon: 'spa',
    title: 'Nutrient-Dense Vegetables',
    info: 'Leafy greens, cruciferous powerhouses, and mineral-dense garden vegetables for structural strength.',
    label: '4 Core Selections',
    color: 'w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center',
  },
  {
    category: 'Proteins',
    icon: 'fitness_center',
    title: 'Clean & Lean Proteins',
    info: 'The fundamental building blocks for muscle protein synthesis, tissue recovery, and endocrine balance.',
    label: 'Complete Amino Profiles',
    color: 'w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center',
  },
  {
    category: 'Grains',
    icon: 'grain',
    title: 'Whole Grains & Complex Carbs',
    info: 'Sustained glycemic release without insulin crashes to power aerobic and anaerobic energy systems.',
    label: 'Slow-Release Energy',
    color: 'w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center',
  },
  {
    category: 'Fats',
    icon: 'water_drop',
    title: 'Heart-Healthy Essential Fats',
    info: 'Crucial for neurological myelination, sterol hormone synthesis, and cellular membrane flexibility.',
    label: 'Cellular & Brain Health',
    color: 'w-7 h-7 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center',
  },
]
export default function FoodGroups({ foods }: { foods: Food[] }) {
  return (
    <div className="max-w-7xl mx-auto w-full px-margin sm:px-gutter-lg flex flex-col gap-16 mb-space-xl">
      {groups.map((group) => {
        const items = foods.filter((food) => food.category === group.category)
        if (!items.length) return null
        return (
          <section className="flex flex-col gap-space-md" key={group.category}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs pb-space-xs border-b border-surface-container-high">
              <div>
                <div className="flex items-center gap-2">
                  <span className={group.color}>
                    <Icon name={group.icon} className="text-body-sm! filled" />
                  </span>
                  <h3 className="text-headline-md text-on-surface">{group.title}</h3>
                </div>
                <p className="text-body-md text-on-surface-variant mt-1">{group.info}</p>
              </div>
              <span className="text-label-md text-primary bg-primary/10 px-space-sm py-1 rounded-full self-start sm:self-auto font-medium">
                {group.label.startsWith('4')
                  ? items.length + ' Core Selection' + (items.length === 1 ? '' : 's')
                  : group.label}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
              {items.map((food) => (
                <FoodCard food={food} key={food.id} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
