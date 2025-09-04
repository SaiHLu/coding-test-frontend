import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createWaste, type CreateWasteRequest } from "../services/create-waste";
import { toast } from "sonner";
import { generateQueryKey } from "@/lib/query-key";

export function useCreateWaste() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateWasteRequest) => createWaste(input),
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      toast.success(data?.message || "Waste created successfully");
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
