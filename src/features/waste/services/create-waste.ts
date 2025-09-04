import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { CreateWasteResponse } from "@/types/waste";

export interface CreateWasteRequest {
  date: string;
  type: string;
  weight: number;
  location: string;
  company_id: number;
}

export async function createWaste(
  data: CreateWasteRequest
): Promise<APIResponse<CreateWasteResponse>> {
  const response = await fetch(`${env.API_URL}/wastes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}
