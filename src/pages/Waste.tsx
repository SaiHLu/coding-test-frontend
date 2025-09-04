import { Loading } from "@/components/loading";
import { useGetWastes } from "@/features/waste/hooks/useGetWastes";
import { useWasteTableState } from "@/features/waste/hooks/useWasteTableState";
import { createTableColumns } from "@/features/waste/components/table-columns";
import { useGetPagination } from "@/hooks/use-get-pagination";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { CreateFormDialog } from "@/features/waste/components/create-form-dialog";
import { EditFormDialog } from "@/features/waste/components/edit-form-dialog";
import { ConfirmAlert } from "@/components/alert/confirm-alert";
import { useDeleteWaste } from "@/features/waste/hooks/useDeleteWaste";

export default function Waste() {
  const { offset, limit } = useGetPagination();
  const { data, isLoading, error } = useGetWastes({
    offset,
    limit,
  });

  const {
    openEditDialog,
    openDeleteConfirmation,
    openCreateWasteDialog,
    setOpenCreateWasteDialog,
    selectedWasteId,
    setOpenEditWasteDialog,
    openConfirmDialog,
    openEditWasteDialog,
    setOpenConfirmDialog,
  } = useWasteTableState();

  const columns = createTableColumns({
    openEditDialog,
    openDeleteConfirmation,
  });

  const { mutate: deleteWaste, isPending: deleteWastePending } =
    useDeleteWaste();

  if (isLoading || deleteWastePending) return <Loading />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="flex flex-col gap-4 py-2 w-full h-full">
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={() => setOpenCreateWasteDialog(true)}
        >
          Create Waste
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={data?.data?.wastes || []}
        pageCount={data?.data?.total || 0}
      />

      <CreateFormDialog
        open={openCreateWasteDialog}
        onOpenChange={setOpenCreateWasteDialog}
      />

      {selectedWasteId && (
        <EditFormDialog
          onOpenChange={setOpenEditWasteDialog}
          open={openEditWasteDialog}
          wasteId={selectedWasteId}
        />
      )}

      <ConfirmAlert
        open={openConfirmDialog}
        onOpenChange={setOpenConfirmDialog}
        onCancel={() => {
          setOpenConfirmDialog(false);
        }}
        onConfirm={() => {
          deleteWaste(selectedWasteId!);
          setOpenConfirmDialog(false);
        }}
      />
    </div>
  );
}
