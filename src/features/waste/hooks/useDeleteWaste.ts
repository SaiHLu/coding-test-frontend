import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteWaste } from "../services/delete-waste";
import { toast } from "sonner";
import { generateQueryKey } from "@/lib/query-key";

export function useDeleteWaste() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (wasteId: number) => deleteWaste(wasteId),
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      toast.success(data?.message || "Waste deleted successfully");
      queryClient.invalidateQueries({
        queryKey: generateQueryKey("wastes").all,
      });
    },
    onError: (error: any) => {
      console.log("error: ", error);
      toast.error(error.response?.data?.error || "Something went wrong");
    },
  });
}
