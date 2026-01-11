"use client"

import type React from "react"
import { useMemo, memo } from "react"
import { FixedSizeList as List } from "react-window"
import type { Employee } from "@/lib/types"

interface EmployeeTableProps {
  employees: Employee[]
  totalCount: number
  filteredCount: number
}

const TableHeader = memo(function TableHeader() {
  return (
    <div className="grid grid-cols-[50px_150px_150px_120px_100px_80px_80px_80px] gap-4 px-4 py-3 bg-muted border-b border-border font-semibold text-sm sticky top-0 z-10">
      <div>ID</div>
      <div>Name</div>
      <div>Email</div>
      <div>Department</div>
      <div>Role</div>
      <div>Salary</div>
      <div>City</div>
      <div>Active</div>
    </div>
  )
})

interface TableRowProps {
  index: number
  style: React.CSSProperties
  data: Employee[]
}

const TableRow = memo(function TableRow({ index, style, data }: TableRowProps) {
  const employee = data[index]

  return (
    <div
      style={style}
      className="grid grid-cols-[50px_150px_150px_120px_100px_80px_80px_80px] gap-4 px-4 py-2 border-b border-border text-sm hover:bg-muted/50 transition-colors"
    >
      <div className="text-muted-foreground">{employee.id}</div>
      <div className="font-medium truncate">{employee.name}</div>
      <div className="text-muted-foreground truncate">{employee.email}</div>
      <div>{employee.department}</div>
      <div className="truncate">{employee.role}</div>
      <div className="text-right">${employee.salary.toLocaleString()}</div>
      <div>{employee.address.city}</div>
      <div>
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${employee.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
        >
          {employee.isActive ? "Yes" : "No"}
        </span>
      </div>
    </div>
  )
})

const EmployeeTable = memo(function EmployeeTable({ employees, totalCount, filteredCount }: EmployeeTableProps) {
  const itemCount = useMemo(() => employees.length, [employees.length])

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      <div className="p-4 bg-muted border-b border-border">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filteredCount}</span> of{" "}
          <span className="font-semibold text-foreground">{totalCount}</span> employees
        </p>
      </div>

      {employees.length === 0 ? (
        <div className="p-8 text-center text-muted-foreground">
          <p className="text-lg font-medium">No results found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div>
          <TableHeader />
          <List height={500} itemCount={itemCount} itemSize={40} width="100%" itemData={employees}>
            {TableRow}
          </List>
        </div>
      )}
    </div>
  )
})

export default EmployeeTable
