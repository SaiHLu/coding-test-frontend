import { SortingDataTableColumn } from "@/components/data-table/sorting-columns";
import { Button } from "@/components/ui/button";
import type { Waste } from "@/types/waste";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";

interface TableColumnsProps {
  openEditDialog: (wasteId: number) => void;
  openDeleteConfirmation: (wasteId: number) => void;
}

export const createTableColumns = ({
  openEditDialog,
  openDeleteConfirmation,
}: TableColumnsProps): ColumnDef<Waste>[] => [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "date",
    header: ({ column }) => {
      return <SortingDataTableColumn column={column} text="Date" />;
    },
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "weight",
    header: "Weight (kg)",
  },
  {
    accessorKey: "location",
    header: "Location",
  },
  {
    accessorKey: "company_id",
    header: "Company ID",
  },
  {
    accessorKey: "created_at",
    header: "Created At",
  },
  {
    accessorKey: "updated_at",
    header: "Updated At",
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
      return (
        <div className="flex gap-2 text-black">
          <Button
            variant="link"
            size="sm"
            className="flex flex-col items-center"
            onClick={() => openEditDialog(row.original.id)}
          >
            <Pencil />
            Edit
          </Button>

          <Button
            variant="link"
            size="sm"
            className="flex flex-col items-center text-red-500"
            onClick={() => openDeleteConfirmation(row.original.id)}
          >
            <Trash />
            Delete
          </Button>
        </div>
      );
    },
  },
];
