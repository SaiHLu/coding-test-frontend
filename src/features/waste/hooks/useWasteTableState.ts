import { useState } from "react";

export function useWasteTableState() {
  const [selectedWasteId, setSelectedWasteId] = useState<number | null>(null);
  const [openCreateWasteDialog, setOpenCreateWasteDialog] = useState(false);
  const [openEditWasteDialog, setOpenEditWasteDialog] = useState(false);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

  const openEditDialog = (wasteId: number) => {
    setSelectedWasteId(wasteId);
    setOpenEditWasteDialog(true);
  };

  const closeEditDialog = () => {
    setSelectedWasteId(null);
    setOpenEditWasteDialog(false);
  };

  const openDeleteConfirmation = (wasteId: number) => {
    setSelectedWasteId(wasteId);
    setOpenConfirmDialog(true);
  };

  const closeDeleteConfirmation = () => {
    setSelectedWasteId(null);
    setOpenConfirmDialog(false);
  };

  return {
    selectedWasteId,
    openCreateWasteDialog,
    setOpenCreateWasteDialog,
    openEditWasteDialog,
    openConfirmDialog,
    openEditDialog,
    closeEditDialog,
    openDeleteConfirmation,
    closeDeleteConfirmation,
    setSelectedWasteId,
    setOpenEditWasteDialog,
    setOpenConfirmDialog,
  };
}
