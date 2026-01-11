"use client"

import { useCallback, memo } from "react"
import type { FilterCondition } from "@/lib/types"
import { FIELD_DEFINITIONS } from "@/lib/field-definitions"
import FilterRow from "./filter-row"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface FilterBuilderProps {
  conditions: FilterCondition[]
  onConditionsChange: (conditions: FilterCondition[]) => void
}

const FilterBuilder = memo(function FilterBuilder({ conditions, onConditionsChange }: FilterBuilderProps) {
  const handleAddFilter = useCallback(() => {
    const newCondition: FilterCondition = {
      id: `filter-${Date.now()}`,
      fieldId: FIELD_DEFINITIONS[0].id,
      operator: FIELD_DEFINITIONS[0].operators[0],
      value: "",
    }
    onConditionsChange([...conditions, newCondition])
  }, [conditions, onConditionsChange])

  const handleRemoveFilter = useCallback(
    (id: string) => {
      onConditionsChange(conditions.filter((c) => c.id !== id))
    },
    [conditions, onConditionsChange],
  )

  const handleConditionChange = useCallback(
    (id: string, updates: Partial<FilterCondition>) => {
      onConditionsChange(conditions.map((c) => (c.id === id ? { ...c, ...updates } : c)))
    },
    [conditions, onConditionsChange],
  )

  const handleClearAll = useCallback(() => {
    onConditionsChange([])
  }, [onConditionsChange])

  return (
    <div className="space-y-4 p-4 bg-card border border-border rounded-lg">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Filters</h2>
        {conditions.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-3">
        {conditions.map((condition, index) => (
          <div key={condition.id} className="flex gap-2">
            <div className="flex-1">
              <FilterRow
                condition={condition}
                onConditionChange={(updates) => handleConditionChange(condition.id, updates)}
              />
            </div>
            <button
              onClick={() => handleRemoveFilter(condition.id)}
              className="h-10 w-10 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors"
              title="Remove filter"
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>

      <Button onClick={handleAddFilter} variant="outline" className="w-full bg-transparent">
        + Add Filter
      </Button>
    </div>
  )
})

export default FilterBuilder
