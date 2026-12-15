import { useState } from 'react'
import type { Meal, GroceryItem } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'
import Dialog from '../Dialog'

type Props = {
  meals: Meal[]
  day: string
  checked: string[]
  onCheck: (names: string[]) => void
  generate: boolean
  onClose: () => void
}
function GroceryChecklist({ meals, day, checked, onCheck, generate, onClose }: Props) {
  const [exporting, setExporting] = useState(false)
  const [message, setMessage] = useState('Copy list for Instacart')
  const items: GroceryItem[] = []
  for (const meal of meals) {
    for (const ingredient of meal.ingredients) {
      const item = items.find((row) => row.name === ingredient.name)
      if (item) item.amount += ingredient.amount ? ' + ' + ingredient.amount : ''
      else items.push({ ...ingredient })
    }
  }
  const list = items
    .map(
      (item) =>
        (checked.includes(item.name) ? '[x] ' : '[ ] ') +
        item.name +
        (item.amount ? ' — ' + item.amount : ''),
    )
    .join('\n')
  async function copy() {
    try {
      await navigator.clipboard.writeText(list)
      setMessage('Copied')
    } catch {
      setMessage('Copy unavailable. Select the text above.')
    }
  }
  function close() {
    setExporting(false)
    setMessage('Copy list for Instacart')
    onClose()
  }
  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-lg shadow-xs flex flex-col gap-space-md ">
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-xs">
          <Icon name="shopping_bag" className="text-primary text-[22px]!" />
          <h3 className="text-headline-sm text-on-surface font-bold">Grocery Checklist</h3>
        </div>
        <span className="bg-surface-container text-on-surface text-label-md px-2.5 py-0.5 rounded-full font-semibold">
          {checked.length}/{items.length} Items
        </span>
      </div>

      <p className="text-body-sm text-secondary">
        Ingredients calculated for your {day} meal intake. Tap items as you inspect pantry inventory.
      </p>

      <div className="flex flex-col gap-space-xs max-h-[380px] overflow-y-auto no-scrollbar pr-1">
        {items.map((item) => {
          const done = checked.includes(item.name)

          return (
            <label
              key={item.name}
              className="flex items-center justify-between gap-space-sm p-space-xs hover:bg-surface-container-low rounded cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-space-sm">
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() =>
                    onCheck(done ? checked.filter((name) => name !== item.name) : [...checked, item.name])
                  }
                  className="w-4 h-4 rounded accent-primary-container cursor-pointer"
                />
                <span className={`text-body-sm ${done ? 'text-secondary line-through' : 'text-on-surface'}`}>
                  {item.name}
                </span>
              </div>
              <span className="text-label-md text-secondary text-right max-w-1/2">{item.amount}</span>
            </label>
          )
        })}
      </div>

      <div className="pt-space-sm border-t border-surface-container flex flex-col gap-space-xs">
        <button
          type="button"
          disabled={!items.length}
          onClick={() => setExporting(true)}
          className="w-full bg-primary-container text-on-primary text-label-lg rounded-full py-space-sm flex items-center justify-center gap-space-xs hover:brightness-110 active:scale-95 transition-all shadow-xs"
        >
          <Icon name="local_shipping" className="text-[18px]!" />
          <span>Export to Instacart / PDF</span>
        </button>

        <button
          type="button"
          disabled={!items.length}
          onClick={() => onCheck(checked.length === items.length ? [] : items.map((item) => item.name))}
          className="w-full bg-surface-container-low text-secondary text-label-md rounded-full py-2 hover:text-on-surface transition-colors"
        >
          {items.length && checked.length === items.length ? 'Unselect All' : 'Select All Pantry Essentials'}
        </button>
      </div>
      {(generate || exporting) && (
        <Dialog title={generate ? 'Generated grocery list' : 'Export grocery list'} onClose={close}>
          <p className="text-secondary">
            {day} · {items.length} ingredients
          </p>
          <div className="grocery-print whitespace-pre-line text-body-sm">
            {list || 'Add meals to build a grocery list.'}
          </div>
          {items.length > 0 && (
            <>
              <button className="rounded-full bg-primary text-white py-3" onClick={() => window.print()}>
                Print / Save PDF
              </button>
              <button className="rounded-full py-3 bg-surface-container" onClick={copy}>
                {message}
              </button>
              <a
                className="text-center text-primary"
                href="https://www.instacart.com/"
                target="_blank"
                rel="noreferrer"
              >
                Open Instacart
              </a>
            </>
          )}
        </Dialog>
      )}
    </div>
  )
}

export default GroceryChecklist
