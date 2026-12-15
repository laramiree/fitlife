import type { Recipe } from '../../types/nutrition'
import Dialog from '../Dialog'

type Props = { recipes: Recipe[]; onClose: () => void }

export default function RecipePack({ recipes, onClose }: Props) {
  const pack = recipes
    .map((recipe) =>
      [
        recipe.name,
        recipe.prepTime + ' · ' + recipe.kcal + ' kcal',
        recipe.ingredients.join(', '),
        recipe.method,
      ].join('\n'),
    )
    .join('\n\n')
  return (
    <Dialog title="FitLife Recipe Pack" onClose={onClose}>
      <p>{recipes.length} drink recipes · $8.50</p>
      <p className="text-body-sm text-secondary">
        Demo checkout. Download a copy of the recipe pack without placing an order or making a payment.
      </p>
      <a
        className="rounded-full bg-primary text-white text-center py-3"
        download="FitLife-Drinks.txt"
        href={'data:text/plain;charset=utf-8,' + encodeURIComponent(pack)}
      >
        Download recipe pack
      </a>
    </Dialog>
  )
}
