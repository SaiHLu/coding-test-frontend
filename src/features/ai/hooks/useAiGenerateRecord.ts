import { useMutation } from "@tanstack/react-query";
import { aiGenerateRecord } from "@/features/ai/services/ai-generate-record";
import { toast } from "sonner";

export function useAiGenerateRecord() {
  return useMutation({
    mutationFn: async () => aiGenerateRecord("company"),
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      toast.success(data?.message || "Generate Company Record successfully");
    },
    onError: (error: any) => {
      console.log("error: ", error);
      toast.error(error.response?.data?.error || "Something went wrong");
    },
  });
}
