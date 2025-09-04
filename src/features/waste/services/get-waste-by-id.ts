import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { GetWasteByIdResponse } from "@/types/waste";

export async function getWasteById(
  id: number
): Promise<APIResponse<GetWasteByIdResponse>> {
  const response = await fetch(`${env.API_URL}/wastes/${id}`);

  return response.json();
}
