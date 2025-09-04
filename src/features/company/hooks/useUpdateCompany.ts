import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { generateQueryKey } from "@/lib/query-key";
import {
  updateCompany,
  type UpdateCompanyRequest,
} from "../services/update-company";

export function useUpdateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: number;
      input: UpdateCompanyRequest;
    }) => updateCompany(id, input),
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      toast.success(data?.message || "Company updated successfully");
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
