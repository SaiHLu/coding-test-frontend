import { SortingDataTableColumn } from "@/components/data-table/sorting-columns";
import { Button } from "@/components/ui/button";
import type { Company } from "@/types/company";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";

interface TableColumnsProps {
  openEditDialog: (companyId: number) => void;
  openDeleteConfirmation: (companyId: number) => void;
}

export const createTableColumns = ({
  openEditDialog,
  openDeleteConfirmation,
}: TableColumnsProps): ColumnDef<Company>[] => [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return <SortingDataTableColumn column={column} text="Name" />;
    },
  },
  {
    accessorKey: "industry",
    header: "Industry",
  },
  {
    accessorKey: "country",
    header: "Country",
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
