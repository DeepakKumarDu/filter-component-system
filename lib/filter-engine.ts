import type { Employee, FilterCondition } from "./types"
import { getFieldDefinition } from "./field-definitions"

// Helper to get nested property value
function getNestedValue(obj: any, path: string): any {
  return path.split(".").reduce((current, prop) => current?.[prop], obj)
}

// Date comparison helper
function parseDateString(dateStr: string): Date {
  const date = new Date(dateStr)
  return date
}

// Apply single condition to a record
function evaluateCondition(record: Employee, condition: FilterCondition): boolean {
  const fieldDef = getFieldDefinition(condition.fieldId)
  if (!fieldDef) return true

  const fieldValue = getNestedValue(record, condition.fieldId)
  const { operator, value, value2 } = condition

  // Text field operations
  if (fieldDef.type === "text") {
    const strValue = String(fieldValue || "").toLowerCase()
    const strCondition = String(value || "").toLowerCase()

    switch (operator) {
      case "equals":
        return strValue === strCondition
      case "contains":
        return strValue.includes(strCondition)
      case "startsWith":
        return strValue.startsWith(strCondition)
      case "endsWith":
        return strValue.endsWith(strCondition)
      case "doesNotContain":
        return !strValue.includes(strCondition)
      default:
        return true
    }
  }

  // Number field operations
  if (fieldDef.type === "number" || fieldDef.type === "amount") {
    const numValue = Number(fieldValue)
    const numCondition = Number(value)
    const numCondition2 = Number(value2)

    switch (operator) {
      case "equals":
        return numValue === numCondition
      case "greaterThan":
        return numValue > numCondition
      case "lessThan":
        return numValue < numCondition
      case "greaterThanOrEqual":
        return numValue >= numCondition
      case "lessThanOrEqual":
        return numValue <= numCondition
      case "between":
        return numValue >= numCondition && numValue <= numCondition2
      default:
        return true
    }
  }

  // Date operations
  if (fieldDef.type === "date") {
    const date = parseDateString(fieldValue)
    const date1 = parseDateString(value)
    const date2 = parseDateString(value2)

    switch (operator) {
      case "between":
        return date >= date1 && date <= date2
      default:
        return true
    }
  }

  // Boolean operations
  if (fieldDef.type === "boolean") {
    return fieldValue === (value === "true" || value === true)
  }

  // Single select operations
  if (fieldDef.type === "singleSelect") {
    const strValue = String(fieldValue || "")
    switch (operator) {
      case "is":
        return strValue === value
      case "isNot":
        return strValue !== value
      default:
        return true
    }
  }

  // Multi-select operations
  if (fieldDef.type === "multiSelect") {
    const arrayValue = Array.isArray(fieldValue) ? fieldValue : [fieldValue]
    const selectedValues = Array.isArray(value) ? value : [value]

    switch (operator) {
      case "in":
        // Check if any selected value is in the field array
        return selectedValues.some((v) => arrayValue.includes(v))
      case "notIn":
        // Check if no selected values are in the field array
        return !selectedValues.some((v) => arrayValue.includes(v))
      default:
        return true
    }
  }

  return true
}

// Apply all conditions to dataset
export function filterEmployees(employees: Employee[], conditions: FilterCondition[]): Employee[] {
  if (conditions.length === 0) return employees

  return employees.filter((employee) => {
    // Group conditions by field
    const conditionsByField = new Map<string, FilterCondition[]>()
    conditions.forEach((condition) => {
      if (!conditionsByField.has(condition.fieldId)) {
        conditionsByField.set(condition.fieldId, [])
      }
      conditionsByField.get(condition.fieldId)!.push(condition)
    })

    // Evaluate each group (OR within same field, AND between fields)
    for (const [fieldId, fieldConditions] of conditionsByField) {
      const fieldMatch = fieldConditions.some((condition) => evaluateCondition(employee, condition))
      if (!fieldMatch) return false
    }

    return true
  })
}

// Validate filter condition
export function validateCondition(condition: FilterCondition): { valid: boolean; error?: string } {
  const fieldDef = getFieldDefinition(condition.fieldId)
  if (!fieldDef) return { valid: false, error: "Invalid field" }

  if (!fieldDef.operators.includes(condition.operator)) {
    return { valid: false, error: "Invalid operator for this field" }
  }

  // Validate required values
  if (!condition.value && condition.operator !== "is") {
    return { valid: false, error: "Value is required" }
  }

  // Validate range operations
  if (
    (condition.operator === "between" ||
      condition.operator === "greaterThanOrEqual" ||
      condition.operator === "lessThanOrEqual") &&
    !condition.value2
  ) {
    return { valid: false, error: "Second value is required" }
  }

  return { valid: true }
}
