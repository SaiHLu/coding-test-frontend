import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { UpdateWasteResponse } from "@/types/waste";

export interface UpdateWasteRequest {
  date?: string;
  type?: string;
  weight?: number;
  location?: string;
  company_id?: number;
}

export async function updateWaste(
  wasteId: number,
  request: UpdateWasteRequest
): Promise<APIResponse<UpdateWasteResponse>> {
  const response = await fetch(`${env.API_URL}/wastes/${wasteId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  return response.json();
}
