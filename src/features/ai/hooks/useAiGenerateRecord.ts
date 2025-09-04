import { useMutation } from "@tanstack/react-query";
import { aiGenerateRecord } from "@/features/ai/services/ai-generate-record";
import { toast } from "sonner";

export function useAiGenerateRecord(
  inputType: "company"
): ReturnType<typeof useMutation<any>>;
export function useAiGenerateRecord(
  inputType: "waste"
): ReturnType<typeof useMutation<any>>;
export function useAiGenerateRecord(inputType: "company" | "waste") {
  return useMutation({
    mutationFn: async () => {
      if (inputType === "company") {
        return aiGenerateRecord("company");
      } else {
        return aiGenerateRecord("waste");
      }
    },
    onSuccess: (data) => {
      if (!data?.success) {
        toast.error(data?.error || "Something went wrong");
        return;
      }

      const recordType = inputType === "company" ? "Company" : "Waste";
      toast.success(
        data?.message || `Generate ${recordType} Record successfully`
      );
    },
    onError: (error: any) => {
      console.log("error: ", error);
      toast.error(error.response?.data?.error || "Something went wrong");
    },
  });
}
