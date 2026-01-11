import type { FieldDefinition } from "./types"

export const FIELD_DEFINITIONS: FieldDefinition[] = [
  {
    id: "name",
    name: "Name",
    type: "text",
    operators: ["equals", "contains", "startsWith", "endsWith", "doesNotContain"],
  },
  {
    id: "email",
    name: "Email",
    type: "text",
    operators: ["equals", "contains", "endsWith"],
  },
  {
    id: "department",
    name: "Department",
    type: "singleSelect",
    operators: ["is", "isNot"],
    options: ["Engineering", "Sales", "Marketing", "HR", "Finance", "Operations", "Product"],
  },
  {
    id: "role",
    name: "Role",
    type: "singleSelect",
    operators: ["is", "isNot"],
    options: [
      "Senior Developer",
      "Junior Developer",
      "Architect",
      "Product Manager",
      "Designer",
      "QA Engineer",
      "Data Scientist",
      "Sales Manager",
      "Account Executive",
      "Marketing Manager",
      "HR Manager",
      "Financial Analyst",
      "Operations Manager",
    ],
  },
  {
    id: "salary",
    name: "Salary",
    type: "amount",
    operators: ["equals", "greaterThan", "lessThan", "between", "greaterThanOrEqual", "lessThanOrEqual"],
  },
  {
    id: "joinDate",
    name: "Join Date",
    type: "date",
    operators: ["between"],
  },
  {
    id: "isActive",
    name: "Active Status",
    type: "boolean",
    operators: ["is"],
  },
  {
    id: "skills",
    name: "Skills",
    type: "multiSelect",
    operators: ["in", "notIn"],
    options: [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "Python",
      "Java",
      "AWS",
      "Docker",
      "Kubernetes",
      "SQL",
      "MongoDB",
      "Redis",
      "Vue",
      "Angular",
    ],
  },
  {
    id: "address.city",
    name: "City",
    type: "singleSelect",
    operators: ["is", "isNot"],
    options: ["San Francisco", "New York", "Los Angeles", "Chicago", "Seattle", "Denver", "Boston", "Austin"],
  },
  {
    id: "projects",
    name: "Projects Count",
    type: "number",
    operators: ["equals", "greaterThan", "lessThan", "between", "greaterThanOrEqual", "lessThanOrEqual"],
  },
  {
    id: "performanceRating",
    name: "Performance Rating",
    type: "number",
    operators: ["greaterThan", "lessThan", "between", "greaterThanOrEqual", "lessThanOrEqual"],
  },
]

export function getFieldDefinition(fieldId: string): FieldDefinition | undefined {
  return FIELD_DEFINITIONS.find((f) => f.id === fieldId)
}

export function getOperatorLabel(operator: string): string {
  const labels: Record<string, string> = {
    equals: "Equals",
    contains: "Contains",
    startsWith: "Starts With",
    endsWith: "Ends With",
    doesNotContain: "Does Not Contain",
    greaterThan: "Greater Than",
    lessThan: "Less Than",
    greaterThanOrEqual: "Greater Than or Equal",
    lessThanOrEqual: "Less Than or Equal",
    between: "Between",
    is: "Is",
    isNot: "Is Not",
    in: "In",
    notIn: "Not In",
  }
  return labels[operator] || operator
}
