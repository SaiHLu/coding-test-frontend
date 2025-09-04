import { Loading } from "@/components/loading";
import { useGetCompanies } from "@/features/company/hooks/useGetCompanies";
import { useCompanyTableState } from "@/features/company/hooks/useCompanyTableState";
import { createTableColumns } from "@/features/company/components/table-columns";
import { useGetPagination } from "@/hooks/use-get-pagination";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { CreateFormDialog } from "@/features/company/components/create-form-dialog";
import { EditFormDialog } from "@/features/company/components/edit-form-dialog";
import { ConfirmAlert } from "@/components/alert/confirm-alert";
import { useDeleteCompany } from "@/features/company/hooks/useDeleteCompany";

export default function Company() {
  const { offset, limit } = useGetPagination();
  const { data, isLoading, error } = useGetCompanies({
    offset,
    limit,
  });

  const {
    openEditDialog,
    openDeleteConfirmation,
    openCreateCompanyDialog,
    setOpenCreateCompanyDialog,
    selectedCompanyId,
    setOpenEditCompanyDialog,
    openConfirmDialog,
    openEditCompanyDialog,
    setOpenConfirmDialog,
  } = useCompanyTableState();

  const columns = createTableColumns({
    openEditDialog,
    openDeleteConfirmation,
  });

  const { mutate: deleteCompany, isPending: deleteCompanyPending } =
    useDeleteCompany();

  if (isLoading || deleteCompanyPending) return <Loading />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="flex flex-col gap-4 py-2 w-full h-full">
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={() => setOpenCreateCompanyDialog(true)}
        >
          Create Company
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={data?.data?.companies || []}
        pageCount={data?.data?.total || 0}
      />

      <CreateFormDialog
        open={openCreateCompanyDialog}
        onOpenChange={setOpenCreateCompanyDialog}
      />

      {selectedCompanyId && (
        <EditFormDialog
          onOpenChange={setOpenEditCompanyDialog}
          open={openEditCompanyDialog}
          companyId={selectedCompanyId}
        />
      )}

      <ConfirmAlert
        open={openConfirmDialog}
        onOpenChange={setOpenConfirmDialog}
        onCancel={() => {
          setOpenConfirmDialog(false);
        }}
        onConfirm={() => {
          deleteCompany(selectedCompanyId!);
          setOpenConfirmDialog(false);
        }}
      />
    </div>
  );
}
