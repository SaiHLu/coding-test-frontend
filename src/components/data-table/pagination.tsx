import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type Table } from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useSearchParams } from "react-router";

interface DataTablePaginationProps<TData> {
  readonly table: Table<TData>;
}

export function DataTablePagination<TData>({
  table,
}: DataTablePaginationProps<TData>) {
  const [searchParams, setSearchParams] = useSearchParams();

  const updatePage = (pageIndex: number) => {
    table.setPageIndex(pageIndex);
    searchParams.set("offset", String(pageIndex + 1));
    setSearchParams(searchParams);
  };

  const onRowsPerPageChange = (value: string) => {
    table.setPageSize(Number(value));
    searchParams.set("limit", value);
    searchParams.set("offset", "1");
    setSearchParams(searchParams);
  };

  return (
    <div className="flex justify-between items-center space-x-6 lg:space-x-8">
      <div className="flex items-center space-x-2">
        <p className="font-medium text-sm">Rows per page</p>
        <Select
          value={`${table.getState().pagination.pageSize}`}
          onValueChange={onRowsPerPageChange}
        >
          <SelectTrigger className="w-[70px] h-8">
            <SelectValue placeholder={table.getState().pagination.pageSize} />
          </SelectTrigger>
          <SelectContent side="top">
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex justify-center items-center w-[100px] font-medium text-sm">
        Page {table.getState().pagination.pageIndex + 1} of{" "}
        {table.getPageCount()}
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          className="hidden lg:flex p-0 w-8 h-8"
          onClick={() => updatePage(0)}
          disabled={!table.getCanPreviousPage()}
        >
          <span className="sr-only">Go to first page</span>
          <ChevronsLeft />
        </Button>
        <Button
          variant="outline"
          className="p-0 w-8 h-8"
          onClick={() => updatePage(table.getState().pagination.pageIndex - 1)}
          disabled={!table.getCanPreviousPage()}
        >
          <span className="sr-only">Go to previous page</span>
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          className="p-0 w-8 h-8"
          onClick={() => updatePage(table.getState().pagination.pageIndex + 1)}
          disabled={!table.getCanNextPage()}
        >
          <span className="sr-only">Go to next page</span>
          <ChevronRight />
        </Button>
        <Button
          variant="outline"
          className="hidden lg:flex p-0 w-8 h-8"
          onClick={() => updatePage(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
        >
          <span className="sr-only">Go to last page</span>
          <ChevronsRight />
        </Button>
      </div>
    </div>
  );
}
