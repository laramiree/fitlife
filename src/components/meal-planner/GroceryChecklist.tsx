import { useState } from "react";

import { GroceryItem } from "../../types";
import Icon from "../ui/Icon";

type Props = {
  items: GroceryItem[];
  checkedIds: string[];
  onToggle: (id: string) => void;
  onSelectAll: () => void;
};

function GroceryChecklist({ items, checkedIds, onToggle, onSelectAll }: Props) {
  const [exported, setExported] = useState(false);

  function handleExport() {
    setExported(true);
    window.setTimeout(() => setExported(false), 2000);
  }

  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-lg shadow-card flex flex-col gap-space-md sticky top-24">
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-xs">
          <Icon name="shopping_bag" className="text-primary text-[22px]" />
          <h3 className="text-headline-sm text-on-surface font-bold">Grocery Checklist</h3>
        </div>
        <span className="bg-surface-container text-on-surface text-label-md px-2.5 py-0.5 rounded-full font-semibold">
          {checkedIds.length}/{items.length} Items
        </span>
      </div>

      <p className="text-body-sm text-secondary">
        Ingredients calculated for your selected meal intake. Tap items as you inspect pantry
        inventory.
      </p>

      <div className="flex flex-col gap-space-xs max-h-[380px] overflow-y-auto no-scrollbar pr-1">
        {items.map((item) => {
          const checked = checkedIds.includes(item.id);

          return (
            <label
              key={item.id}
              className="flex items-center justify-between gap-space-sm p-space-xs hover:bg-surface-container-low rounded cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-space-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(item.id)}
                  className="w-4 h-4 rounded accent-primary-container cursor-pointer"
                />
                <span
                  className={`text-body-sm ${checked ? "text-secondary line-through" : "text-on-surface"}`}
                >
                  {item.name}
                </span>
              </div>
              <span className="text-label-md text-secondary flex-shrink-0">{item.amount}</span>
            </label>
          );
        })}
      </div>

      <div className="pt-space-sm border-t border-surface-container flex flex-col gap-space-xs">
        <button
          type="button"
          onClick={handleExport}
          className="w-full bg-primary-container text-on-primary text-label-lg rounded-full py-space-sm flex items-center justify-center gap-space-xs hover:brightness-110 active:scale-95 transition-all shadow-sm"
        >
          <Icon name={exported ? "download_done" : "local_shipping"} className="text-[18px]" />
          <span>{exported ? "Exported Successfully" : "Export to Instacart / PDF"}</span>
        </button>

        <button
          type="button"
          onClick={onSelectAll}
          className="w-full bg-surface-container-low text-secondary text-label-md rounded-full py-2 hover:text-on-surface transition-colors"
        >
          Select All Pantry Essentials
        </button>
      </div>
    </div>
  );
}

export default GroceryChecklist;
