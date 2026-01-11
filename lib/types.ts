export type FieldType = "text" | "number" | "date" | "amount" | "singleSelect" | "multiSelect" | "boolean"

export type OperatorType =
  | "equals"
  | "contains"
  | "startsWith"
  | "endsWith"
  | "doesNotContain"
  | "greaterThan"
  | "lessThan"
  | "greaterThanOrEqual"
  | "lessThanOrEqual"
  | "between"
  | "is"
  | "isNot"
  | "in"
  | "notIn"

export interface FieldDefinition {
  id: string
  name: string
  type: FieldType
  operators: OperatorType[]
  options?: string[] // for select fields
}

export interface FilterCondition {
  id: string
  fieldId: string
  operator: OperatorType
  value: any
  value2?: any // for range operations
}

export interface Employee {
  id: number
  name: string
  email: string
  department: string
  role: string
  salary: number
  joinDate: string
  isActive: boolean
  skills: string[]
  address: {
    city: string
    state: string
    country: string
  }
  projects: number
  lastReview: string
  performanceRating: number
}

export interface FilterState {
  conditions: FilterCondition[]
  logicOperator: "AND" | "OR" // AND between different fields, OR within same field
}
