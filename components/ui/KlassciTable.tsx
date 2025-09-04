'use client'

import { useState } from 'react'
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Button,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Pagination,
  Selection,
  SortDescriptor
} from '@nextui-org/react'
import { Search, Filter, Download, MoreVertical, ArrowUpDown } from 'lucide-react'

interface TableColumn {
  key: string
  label: string
  sortable?: boolean
  width?: string | number
  align?: 'start' | 'center' | 'end'
  render?: (item: any, key: string) => React.ReactNode
}

interface TableAction {
  key: string
  label: string
  icon?: React.ReactNode
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  onAction: (item: any) => void
}

interface KlassciTableProps {
  // Data
  data: any[]
  columns: TableColumn[]
  
  // Configuration
  rowKey: string
  selectionMode?: 'none' | 'single' | 'multiple'
  
  // Features
  searchable?: boolean
  searchPlaceholder?: string
  searchKeys?: string[]
  
  sortable?: boolean
  sortDescriptor?: SortDescriptor
  onSortChange?: (descriptor: SortDescriptor) => void
  
  paginated?: boolean
  rowsPerPage?: number
  
  // Actions
  actions?: TableAction[]
  bulkActions?: TableAction[]
  
  // Styling
  variant?: 'default' | 'striped' | 'bordered'
  size?: 'sm' | 'md' | 'lg'
  
  // Custom styling
  className?: string
  headerClassName?: string
  bodyClassName?: string
  
  // Loading
  isLoading?: boolean
  loadingContent?: React.ReactNode
  
  // Empty state
  emptyContent?: React.ReactNode
}

export default function KlassciTable({
  data,
  columns,
  rowKey,
  selectionMode = 'none',
  searchable = false,
  searchPlaceholder = 'Rechercher...',
  searchKeys = [],
  sortable = true,
  sortDescriptor,
  onSortChange,
  paginated = true,
  rowsPerPage = 10,
  actions = [],
  bulkActions = [],
  variant = 'default',
  size = 'md',
  className = '',
  headerClassName = '',
  bodyClassName = '',
  isLoading = false,
  loadingContent,
  emptyContent
}: KlassciTableProps) {
  
  const [searchValue, setSearchValue] = useState('')
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set([]))
  const [page, setPage] = useState(1)
  const [internalSortDescriptor, setInternalSortDescriptor] = useState<SortDescriptor>({
    column: columns[0]?.key || '',
    direction: 'ascending'
  })

  const currentSortDescriptor = sortDescriptor || internalSortDescriptor
  const handleSortChange = onSortChange || setInternalSortDescriptor

  // Filter data based on search
  const filteredData = searchable && searchValue
    ? data.filter(item => {
        const keysToSearch = searchKeys.length > 0 ? searchKeys : Object.keys(item)
        return keysToSearch.some(key => 
          String(item[key]).toLowerCase().includes(searchValue.toLowerCase())
        )
      })
    : data

  // Sort data
  const sortedData = sortable && currentSortDescriptor.column
    ? [...filteredData].sort((a, b) => {
        const column = currentSortDescriptor.column
        const aValue = a[column]
        const bValue = b[column]
        
        let result = 0
        if (aValue < bValue) result = -1
        if (aValue > bValue) result = 1
        
        return currentSortDescriptor.direction === 'descending' ? -result : result
      })
    : filteredData

  // Paginate data
  const totalPages = paginated ? Math.ceil(sortedData.length / rowsPerPage) : 1
  const paginatedData = paginated
    ? sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage)
    : sortedData

  const renderCell = (item: any, columnKey: string) => {
    const column = columns.find(col => col.key === columnKey)
    
    if (column?.render) {
      return column.render(item, columnKey)
    }
    
    const cellValue = item[columnKey]
    
    // Default rendering based on value type
    if (typeof cellValue === 'boolean') {
      return (
        <Chip color={cellValue ? 'success' : 'danger'} variant="flat" size="sm">
          {cellValue ? 'Actif' : 'Inactif'}
        </Chip>
      )
    }
    
    if (Array.isArray(cellValue)) {
      return cellValue.join(', ')
    }
    
    return String(cellValue || '')
  }

  const topContent = (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between gap-3 items-end">
        {searchable && (
          <Input
            isClearable
            placeholder={searchPlaceholder}
            startContent={<Search className="w-4 h-4" />}
            value={searchValue}
            onValueChange={setSearchValue}
            className="w-full sm:max-w-[44%]"
            variant="bordered"
          />
        )}
        
        <div className="flex gap-3">
          {bulkActions.length > 0 && selectedKeys !== 'all' && selectedKeys.size > 0 && (
            <Dropdown>
              <DropdownTrigger>
                <Button variant="flat" startContent={<Filter className="w-4 h-4" />}>
                  Actions ({selectedKeys.size})
                </Button>
              </DropdownTrigger>
              <DropdownMenu>
                {bulkActions.map(action => (
                  <DropdownItem 
                    key={action.key}
                    startContent={action.icon}
                    color={action.color}
                    onPress={() => {
                      const selectedItems = paginatedData.filter(item => 
                        selectedKeys.has(item[rowKey])
                      )
                      action.onAction(selectedItems)
                    }}
                  >
                    {action.label}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          )}
          
          <Button
            variant="flat"
            startContent={<Download className="w-4 h-4" />}
          >
            Exporter
          </Button>
        </div>
      </div>
      
      {filteredData.length > 0 && (
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            Total: {filteredData.length} élément{filteredData.length > 1 ? 's' : ''}
          </span>
          {selectedKeys !== 'all' && selectedKeys.size > 0 && (
            <span className="text-sm text-gray-500">
              {selectedKeys.size} élément{selectedKeys.size > 1 ? 's' : ''} sélectionné{selectedKeys.size > 1 ? 's' : ''}
            </span>
          )}
        </div>
      )}
    </div>
  )

  const bottomContent = paginated && totalPages > 1 ? (
    <div className="flex w-full justify-center">
      <Pagination
        isCompact
        showControls
        showShadow
        color="primary"
        page={page}
        total={totalPages}
        onChange={setPage}
      />
    </div>
  ) : null

  return (
    <div className={`klassci-table-container ${className}`}>
      <Table
        aria-label="Table with custom cells, pagination and sorting"
        isHeaderSticky
        bottomContent={bottomContent}
        bottomContentPlacement="outside"
        selectedKeys={selectedKeys}
        selectionMode={selectionMode}
        sortDescriptor={currentSortDescriptor}
        topContent={topContent}
        topContentPlacement="outside"
        onSelectionChange={setSelectedKeys}
        onSortChange={handleSortChange}
        classNames={{
          wrapper: `klassci-table-wrapper ${variant === 'bordered' ? 'border' : ''} ${variant === 'striped' ? 'striped' : ''}`,
          th: `klassci-table-header ${headerClassName}`,
          tbody: `klassci-table-body ${bodyClassName}`,
          td: "klassci-table-cell"
        }}
        className="klassci-table"
      >
        <TableHeader columns={columns}>
          {(column) => (
            <TableColumn
              key={column.key}
              width={column.width}
              align={column.align}
              allowsSorting={sortable && column.sortable !== false}
            >
              <div className="flex items-center space-x-1">
                <span>{column.label}</span>
                {sortable && column.sortable !== false && (
                  <ArrowUpDown className="w-3 h-3 opacity-50" />
                )}
              </div>
            </TableColumn>
          )}
          {actions.length > 0 && (
            <TableColumn key="actions" width={80} align="center">
              Actions
            </TableColumn>
          )}
        </TableHeader>
        
        <TableBody 
          items={paginatedData} 
          isLoading={isLoading}
          loadingContent={loadingContent}
          emptyContent={emptyContent || "Aucune donnée disponible"}
        >
          {(item) => (
            <TableRow key={item[rowKey]}>
              {columns.map(column => (
                <TableCell key={column.key}>
                  {renderCell(item, column.key)}
                </TableCell>
              ))}
              
              {actions.length > 0 && (
                <TableCell>
                  <div className="flex items-center gap-1">
                    {actions.slice(0, 2).map(action => (
                      <Button
                        key={action.key}
                        isIconOnly
                        size="sm"
                        variant="light"
                        color={action.color}
                        onPress={() => action.onAction(item)}
                      >
                        {action.icon}
                      </Button>
                    ))}
                    
                    {actions.length > 2 && (
                      <Dropdown>
                        <DropdownTrigger>
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownTrigger>
                        <DropdownMenu>
                          {actions.slice(2).map(action => (
                            <DropdownItem
                              key={action.key}
                              startContent={action.icon}
                              color={action.color}
                              onPress={() => action.onAction(item)}
                            >
                              {action.label}
                            </DropdownItem>
                          ))}
                        </DropdownMenu>
                      </Dropdown>
                    )}
                  </div>
                </TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}