import Icon from '../../../components/ui/Icon'

type Props = {
  onAdd: () => void
}

function AddMealSlot({ onAdd }: Props) {
  return (
    <div className="border-2 border-dashed border-primary-container/50 bg-primary-fixed/5 hover:bg-primary-fixed/10 transition-colors rounded-lg p-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md">
      <div className="flex items-center gap-space-md">
        <div className="w-12 h-12 rounded-full bg-primary-container/20 text-primary flex items-center justify-center flex-shrink-0">
          <Icon name="add" className="text-[24px]!" />
        </div>
        <div className="flex flex-col">
          <h5 className="text-headline-sm text-on-surface font-semibold">
            Add Additional Snack or Supplement
          </h5>
          <p className="text-body-sm text-secondary">
            Electrolytes, pre-workout amino acids, or extra casein protein.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="bg-primary text-on-primary text-label-lg rounded-full px-space-md py-space-sm flex items-center gap-1 shadow-xs hover:brightness-110 active:scale-95 transition-all flex-shrink-0"
      >
        <Icon name="add_circle" className="text-[18px]!" />
        <span>Add Meal</span>
      </button>
    </div>
  )
}

export default AddMealSlot
