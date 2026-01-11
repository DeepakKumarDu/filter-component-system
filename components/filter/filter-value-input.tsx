"use client"

import type React from "react"
import { memo, useCallback } from "react"
import type { FieldType, OperatorType } from "@/lib/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

interface FilterValueInputProps {
  fieldType: FieldType
  operator: OperatorType
  value: any
  value2?: any
  options?: string[]
  onChange: (value: any, value2?: any) => void
}

const FilterValueInput = memo(function FilterValueInput({
  fieldType,
  operator,
  value,
  value2,
  options,
  onChange,
}: FilterValueInputProps) {
  const handleValueChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value, value2)
    },
    [value2, onChange],
  )

  const handleValue2Change = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(value, e.target.value)
    },
    [value, onChange],
  )

  const handleSelectChange = useCallback(
    (newValue: string) => {
      onChange(newValue, value2)
    },
    [value2, onChange],
  )

  const handleSelectValue2Change = useCallback(
    (newValue: string) => {
      onChange(value, newValue)
    },
    [value, onChange],
  )

  const handleMultiSelectChange = useCallback(
    (newValue: string) => {
      const currentValues = Array.isArray(value) ? value : []
      const updated = currentValues.includes(newValue)
        ? currentValues.filter((v) => v !== newValue)
        : [...currentValues, newValue]
      onChange(updated, value2)
    },
    [value, value2, onChange],
  )

  // Text input
  if (fieldType === "text") {
    return (
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Value</label>
        <Input
          type="text"
          value={value || ""}
          onChange={handleValueChange}
          placeholder="Enter text..."
          className="h-10"
        />
      </div>
    )
  }

  // Number input
  if (fieldType === "number") {
    return (
      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Value</label>
        <div className="flex gap-2">
          <Input
            type="number"
            value={value || ""}
            onChange={handleValueChange}
            placeholder="Enter number..."
            className="h-10 flex-1"
          />
          {(operator === "between" || operator === "greaterThanOrEqual" || operator === "lessThanOrEqual") && (
            <Input
              type="number"
              value={value2 || ""}
              onChange={handleValue2Change}
              placeholder="To..."
              className="h-10 flex-1"
            />
          )}
        </div>
      </div>
    )
  }

  // Amount input (with formatting)
  if (fieldType === "amount") {
    return (
      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Amount</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
            <Input
              type="number"
              value={value || ""}
              onChange={handleValueChange}
              placeholder="0"
              className="h-10 pl-7"
            />
          </div>
          {operator === "between" && (
            <div className="relative flex-1">
              <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
              <Input
                type="number"
                value={value2 || ""}
                onChange={handleValue2Change}
                placeholder="0"
                className="h-10 pl-7"
              />
            </div>
          )}
        </div>
      </div>
    )
  }

  // Date input
  if (fieldType === "date") {
    return (
      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Date Range</label>
        <div className="flex gap-2">
          <Input type="date" value={value || ""} onChange={handleValueChange} className="h-10 flex-1" />
          <Input type="date" value={value2 || ""} onChange={handleValue2Change} className="h-10 flex-1" />
        </div>
      </div>
    )
  }

  // Single select
  if (fieldType === "singleSelect") {
    return (
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Value</label>
        <Select value={value || ""} onValueChange={handleSelectChange}>
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options?.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    )
  }

  // Multi select
  if (fieldType === "multiSelect") {
    const selectedValues = Array.isArray(value) ? value : []
    return (
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Select Values</label>
        <div className="border border-border rounded-md p-2 max-h-40 overflow-y-auto bg-background">
          {options?.map((opt) => (
            <label key={opt} className="flex items-center gap-2 p-1 hover:bg-muted rounded cursor-pointer">
              <input
                type="checkbox"
                checked={selectedValues.includes(opt)}
                onChange={() => handleMultiSelectChange(opt)}
                className="w-4 h-4"
              />
              <span className="text-sm">{opt}</span>
            </label>
          ))}
        </div>
      </div>
    )
  }

  // Boolean
  if (fieldType === "boolean") {
    return (
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Value</label>
        <Select value={value ? "true" : "false"} onValueChange={(v) => onChange(v === "true")}>
          <SelectTrigger className="h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">True</SelectItem>
            <SelectItem value="false">False</SelectItem>
          </SelectContent>
        </Select>
      </div>
    )
  }

  return null
})

export default FilterValueInput
