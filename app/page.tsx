"use client"

import { useState, useCallback, useMemo, memo } from "react"
import { generateMockEmployees } from "@/lib/mock-data"
import { filterEmployees } from "@/lib/filter-engine"
import type { FilterCondition } from "@/lib/types"
import FilterBuilder from "@/components/filter/filter-builder"
import EmployeeTable from "@/components/table/employee-table"

const MemoizedFilterBuilder = memo(FilterBuilder)
const MemoizedEmployeeTable = memo(EmployeeTable)

export default function Home() {
  const [conditions, setConditions] = useState<FilterCondition[]>([])

  // Generate employee data once on component mount
  const allEmployees = useMemo(() => generateMockEmployees(), [])

  // Filter employees based on conditions
  const filteredEmployees = useMemo(() => filterEmployees(allEmployees, conditions), [allEmployees, conditions])

  const handleConditionsChange = useCallback((newConditions: FilterCondition[]) => {
    setConditions(newConditions)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground">Employee Database</h1>
          <p className="text-muted-foreground mt-2">Filter and manage employee records with advanced filtering</p>
        </div>

        {/* Filter Builder */}
        <MemoizedFilterBuilder conditions={conditions} onConditionsChange={handleConditionsChange} />

        {/* Results Table */}
        <MemoizedEmployeeTable
          employees={filteredEmployees}
          totalCount={allEmployees.length}
          filteredCount={filteredEmployees.length}
        />
      </div>
    </main>
  )
}
