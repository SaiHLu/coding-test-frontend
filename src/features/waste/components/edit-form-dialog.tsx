import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAiGenerateRecord } from "../../ai/hooks/useAiGenerateRecord";
import { useEffect } from "react";
import { useGetWasteById } from "../hooks/useGetWasteById";
import { Loading } from "@/components/loading";
import { useUpdateWaste } from "../hooks/useUpdateWaste";
import { useGetCompanies } from "../../company/hooks/useGetCompanies";

interface WasteFormProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly wasteId: number;
}

const formSchema = z.object({
  date: z.string().min(1, { message: "date is required" }),
  type: z.string().min(1, { message: "type is required" }).max(100),
  weight: z.number().min(0.01, { message: "weight must be greater than 0" }),
  location: z.string().min(1, { message: "location is required" }).max(100),
  company_id: z.number().min(1, { message: "company is required" }),
});

export function EditFormDialog({
  onOpenChange,
  open,
  wasteId,
}: WasteFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: "",
      type: "",
      weight: 0,
      location: "",
      company_id: 0,
    },
  });

  const { data, isLoading } = useGetWasteById(wasteId);

  const { mutate: updateWaste, isPending: updateWastePending } =
    useUpdateWaste();
  const { mutateAsync: aiGenerateRecord, isPending: aiGenerateRecordPending } =
    useAiGenerateRecord("waste");

  // Fetch companies for the select dropdown
  const { data: companiesData, isLoading: companiesLoading } = useGetCompanies({
    limit: 100, // Get more companies for the dropdown
    offset: 1,
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    updateWaste({
      id: wasteId,
      input: {
        date: data.date,
        type: data.type,
        weight: data.weight,
        location: data.location,
        company_id: data.company_id,
      },
    });

    form.reset();
    onOpenChange(false);
  }

  async function onFillWithAI() {
    try {
      const response = await aiGenerateRecord();

      if (response?.data?.ai) {
        const wasteData = response.data.ai;

        // Convert ISO date to YYYY-MM-DD format for date input
        const dateValue = wasteData.date
          ? new Date(wasteData.date).toISOString().split("T")[0]
          : "";

        form.setValue("date", dateValue);
        form.setValue("type", wasteData.type || "");
        form.setValue("weight", wasteData.weight || 0);
        form.setValue("location", wasteData.location || "");
        form.setValue("company_id", wasteData.company_id || 0);
      }
    } catch (error) {
      console.error("Failed to generate AI data:", error);
    }
  }

  useEffect(() => {
    if (data) {
      const wasteData = data?.data?.waste;
      // Convert ISO date to YYYY-MM-DD format for date input
      const dateValue = wasteData?.date
        ? new Date(wasteData.date).toISOString().split("T")[0]
        : "";

      form.reset({
        date: dateValue,
        type: wasteData?.type,
        weight: wasteData?.weight,
        location: wasteData?.location,
        company_id: wasteData?.company_id,
      });
    }
  }, [data]);

  if (isLoading) return <Loading />;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="min-w-xl max-w-2xl overflow-y-auto">
        <DialogTitle>Edit Waste</DialogTitle>
        <DialogDescription className="sr-only"></DialogDescription>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">Date:</FormLabel>
                    <FormControl className="flex-1">
                      <Input
                        type="date"
                        disabled={aiGenerateRecordPending}
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">Type:</FormLabel>
                    <FormControl className="flex-1">
                      <Input
                        placeholder="Enter waste type"
                        disabled={aiGenerateRecordPending}
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="weight"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">
                      Weight (kg):
                    </FormLabel>
                    <FormControl className="flex-1">
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="Enter weight"
                        disabled={aiGenerateRecordPending}
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value) || 0)
                        }
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">Location:</FormLabel>
                    <FormControl className="flex-1">
                      <Input
                        placeholder="Enter location"
                        disabled={aiGenerateRecordPending}
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="company_id"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">Company:</FormLabel>
                    <FormControl className="flex-1">
                      <Select
                        value={field.value ? field.value.toString() : ""}
                        onValueChange={(value) =>
                          field.onChange(parseInt(value))
                        }
                        disabled={aiGenerateRecordPending || companiesLoading}
                      >
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              companiesLoading
                                ? "Loading companies..."
                                : "Select a company"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {companiesData?.data?.companies?.length === 0 ? (
                            <SelectItem value="" disabled>
                              No companies available
                            </SelectItem>
                          ) : (
                            companiesData?.data?.companies?.map((company) => (
                              <SelectItem
                                key={company.id}
                                value={company.id.toString()}
                              >
                                {company.name}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={aiGenerateRecordPending}
                onClick={onFillWithAI}
              >
                {aiGenerateRecordPending ? "Generating..." : "Fill with AI"}
              </Button>
              <Button
                type="submit"
                disabled={updateWastePending || aiGenerateRecordPending}
              >
                Submit
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
