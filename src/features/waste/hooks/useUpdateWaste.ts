import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateWaste, type UpdateWasteRequest } from "../services/update-waste";
import { toast } from "sonner";
import { generateQueryKey } from "@/lib/query-key";

export function useUpdateWaste() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: number;
      input: UpdateWasteRequest;
    }) => updateWaste(id, input),
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      toast.success(data?.message || "Waste updated successfully");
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
