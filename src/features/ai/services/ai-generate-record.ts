import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { AiGenerateCompanyResponse } from "@/types/company";

export async function aiGenerateRecord(
  input_type: "company" | "waste"
): Promise<APIResponse<AiGenerateCompanyResponse>> {
  const response = await fetch(`${env.API_URL}/ai/generate`, {
    method: "POST",
    body: JSON.stringify({
      input_type: input_type,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.json();
}
