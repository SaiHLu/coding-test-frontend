import type { Column } from "@tanstack/table-core";
import { ArrowUpDown } from "lucide-react";
import { Button } from "../ui/button";

interface SortingColumnProps<TData, TValue> {
  readonly column: Column<TData, TValue>;
  readonly text: string;
}

export function SortingDataTableColumn<TData, TValue>({
  column,
  text,
}: SortingColumnProps<TData, TValue>) {
  return (
    <Button
      variant="ghost"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {text}
      <ArrowUpDown className="ml-2 w-4 h-4" />
    </Button>
  );
}
