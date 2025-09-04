import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCompany } from "../services/delete-company";
import { generateQueryKey } from "@/lib/query-key";
import { toast } from "sonner";

export function useDeleteCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (companyId: number) => await deleteCompany(companyId),
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      toast.success(data?.message || "Company deleted successfully");

      queryClient.invalidateQueries({
        queryKey: generateQueryKey("companies").all,
      });
    },
    onError: (error: any) => {
      console.log("error: ", error);
      toast.error(error.response?.data?.error || "Something went wrong");
    },
  });
}
