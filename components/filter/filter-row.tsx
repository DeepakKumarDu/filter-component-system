"use client"

import { useCallback, useMemo, memo } from "react"
import type { FilterCondition } from "@/lib/types"
import { FIELD_DEFINITIONS, getOperatorLabel, getFieldDefinition } from "@/lib/field-definitions"
import FilterValueInput from "./filter-value-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface FilterRowProps {
  condition: FilterCondition
  onConditionChange: (updates: Partial<FilterCondition>) => void
}

const FilterRow = memo(function FilterRow({ condition, onConditionChange }: FilterRowProps) {
  const fieldDef = useMemo(() => getFieldDefinition(condition.fieldId), [condition.fieldId])

  const handleFieldChange = useCallback(
    (newFieldId: string) => {
      const newFieldDef = getFieldDefinition(newFieldId)
      if (newFieldDef) {
        onConditionChange({
          fieldId: newFieldId,
          operator: newFieldDef.operators[0],
          value: "",
          value2: undefined,
        })
      }
    },
    [onConditionChange],
  )

  const handleOperatorChange = useCallback(
    (newOperator: string) => {
      onConditionChange({
        operator: newOperator as any,
        value: "",
        value2: undefined,
      })
    },
    [onConditionChange],
  )

  const handleValueChange = useCallback(
    (value: any, value2?: any) => {
      onConditionChange({
        value,
        value2,
      })
    },
    [onConditionChange],
  )

  if (!fieldDef) return null

  return (
    <div className="flex gap-3 items-end">
      {/* Field Selector */}
      <div className="flex-1 min-w-[150px]">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Field</label>
        <Select value={condition.fieldId} onValueChange={handleFieldChange}>
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FIELD_DEFINITIONS.map((field) => (
              <SelectItem key={field.id} value={field.id}>
                {field.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Operator Selector */}
      <div className="flex-1 min-w-[140px]">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Operator</label>
        <Select value={condition.operator} onValueChange={handleOperatorChange}>
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {fieldDef.operators.map((op) => (
              <SelectItem key={op} value={op}>
                {getOperatorLabel(op)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Value Input */}
      <div className="flex-1 min-w-[180px]">
        <FilterValueInput
          fieldType={fieldDef.type}
          operator={condition.operator}
          value={condition.value}
          value2={condition.value2}
          options={fieldDef.options}
          onChange={handleValueChange}
        />
      </div>
    </div>
  )
})

export default FilterRow
