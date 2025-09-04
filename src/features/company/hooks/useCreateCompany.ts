import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCompany,
  type CreateCompanyRequest,
} from "../services/create-company";
import { toast } from "sonner";
import { generateQueryKey } from "@/lib/query-key";

export function useCreateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateCompanyRequest) => createCompany(input),
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      toast.success(data?.message || "Company created successfully");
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
