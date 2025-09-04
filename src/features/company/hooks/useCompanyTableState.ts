import { useState } from "react";

export function useCompanyTableState() {
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(
    null
  );
  const [openCreateCompanyDialog, setOpenCreateCompanyDialog] = useState(false);
  const [openEditCompanyDialog, setOpenEditCompanyDialog] = useState(false);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

  const openEditDialog = (companyId: number) => {
    setSelectedCompanyId(companyId);
    setOpenEditCompanyDialog(true);
  };

  const closeEditDialog = () => {
    setSelectedCompanyId(null);
    setOpenEditCompanyDialog(false);
  };

  const openDeleteConfirmation = (companyId: number) => {
    setSelectedCompanyId(companyId);
    setOpenConfirmDialog(true);
  };

  const closeDeleteConfirmation = () => {
    setSelectedCompanyId(null);
    setOpenConfirmDialog(false);
  };

  return {
    selectedCompanyId,
    openCreateCompanyDialog,
    setOpenCreateCompanyDialog,
    openEditCompanyDialog,
    openConfirmDialog,
    openEditDialog,
    closeEditDialog,
    openDeleteConfirmation,
    closeDeleteConfirmation,
    setSelectedCompanyId,
    setOpenEditCompanyDialog,
    setOpenConfirmDialog,
  };
}
