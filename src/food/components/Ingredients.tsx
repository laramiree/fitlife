import Icon from '../../components/ui/Icon'
import type { Recipe } from '../types/catalog'
function formatQuantity(amount: number) {
  const whole = Math.floor(amount)
  const fraction = ['', '1/8', '1/4', '3/8', '1/2', '5/8', '3/4', '7/8'][Math.round((amount - whole) * 8)]
  if (!fraction) return String(amount)
  return whole ? whole + ' ' + fraction : fraction
}
export default function Ingredients({ recipe, portions }: { recipe: Recipe; portions: number }) {
  const items = recipe.items.map((item) => ({
    ...item,
    quantity: formatQuantity((item.quantity * portions) / recipe.servings),
  }))
  const cart = [
    recipe.title || recipe.name,
    'Servings: ' + portions,
    ...items.map((item) => item.quantity + ' ' + item.label),
  ].join('\n')

  return (
    <div className="lg:col-span-5 bg-surface-container-lowest rounded-lg p-space-lg shadow-xs flex flex-col gap-space-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-space-sm">
          <Icon name="kitchen" className="text-primary text-[24px]!" />
          <h2 className="text-headline-sm font-bold text-inverse-surface">Ingredients</h2>
        </div>
        <span className="text-label-md text-secondary bg-surface-container-low px-space-sm py-1 rounded-full">
          Scaled for {portions} {portions === 1 ? 'portion' : 'portions'}
        </span>
      </div>
      <p className="text-body-sm text-secondary">
        Click ingredients to check them off as you prepare your mise-en-place.
      </p>
      <ul className="flex flex-col gap-space-sm">
        {items.map((item) => (
          <li key={item.label}>
            <label className="flex items-start gap-space-md p-space-sm rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer group">
              <input
                type="checkbox"
                className="peer shrink-0 mt-1 w-5 h-5 rounded accent-primary-container cursor-pointer"
              />
              <span className="flex-grow peer-checked:line-through peer-checked:opacity-50">
                <span className="text-body-md text-inverse-surface group-hover:text-primary transition-colors font-medium">
                  {item.quantity} {item.label}
                </span>
                {item.note && <span className="block text-body-sm text-secondary">{item.note}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="p-space-md bg-surface-container-low rounded-lg flex items-center justify-between text-secondary flex-wrap gap-2 no-print">
        <span className="text-label-md">Need groceries delivered?</span>
        <a
          className="text-primary hover:underline text-label-md font-bold flex items-center gap-1"
          download="fitlife-groceries.txt"
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent(cart)}
        >
          Export Cart <Icon name="arrow_outward" className="text-[16px]!" />
        </a>
      </div>
    </div>
  )
}
