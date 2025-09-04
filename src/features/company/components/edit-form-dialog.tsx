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
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAiGenerateRecord } from "../../ai/hooks/useAiGenerateRecord";
import { useEffect } from "react";
import { useGetCompanyById } from "../hooks/useGetCompanyById";
import { Loading } from "@/components/loading";
import { useUpdateCompany } from "../hooks/useUpdateCompany";

interface CompanyFormProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly companyId: number;
}

const formSchema = z.object({
  name: z.string().min(1, { error: "name is required" }).max(100),
  industry: z.string().min(1, { error: "industry is required" }).max(100),
  country: z.string().min(1, { error: "country is required" }).max(100),
});

export function EditFormDialog({
  onOpenChange,
  open,
  companyId,
}: CompanyFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      industry: "",
      country: "",
    },
  });

  const { data, isLoading } = useGetCompanyById(companyId);

  const { mutate: updateCompany, isPending: updateCompanyPending } =
    useUpdateCompany();
  const { mutateAsync: aiGenerateRecord, isPending: aiGenerateRecordPending } =
    useAiGenerateRecord("company");

  function onSubmit(data: z.infer<typeof formSchema>) {
    updateCompany({
      id: companyId,
      input: {
        name: data.name,
        industry: data.industry,
        country: data.country,
      },
    });

    form.reset();
    onOpenChange(false);
  }

  async function onFillWithAI() {
    try {
      const response = await aiGenerateRecord();

      if (response?.data?.ai) {
        const companyData = response.data.ai;
        form.setValue("name", companyData.name || "");
        form.setValue("industry", companyData.industry || "");
        form.setValue("country", companyData.country || "");
      }
    } catch (error) {
      console.error("Failed to generate AI data:", error);
    }
  }

  useEffect(() => {
    if (data) {
      form.reset({
        name: data?.data?.company?.name,
        industry: data?.data?.company?.industry,
        country: data?.data?.company?.country,
      });
    }
  }, [data]);

  if (isLoading) return <Loading />;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="min-w-xl max-w-2xl overflow-y-auto">
        <DialogTitle>Create Company</DialogTitle>
        <DialogDescription className="sr-only"></DialogDescription>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">Name:</FormLabel>
                    <FormControl className="flex-1">
                      <Input
                        placeholder="Enter full name"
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
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">Industry:</FormLabel>
                    <FormControl className="flex-1">
                      <Input
                        placeholder="Enter industry"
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
              name="country"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center gap-4">
                    <FormLabel className="w-32 shrink-0">Country:</FormLabel>
                    <FormControl className="flex-1">
                      <Input
                        placeholder="Enter country"
                        disabled={aiGenerateRecordPending}
                        {...field}
                      />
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
                disabled={updateCompanyPending || aiGenerateRecordPending}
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
