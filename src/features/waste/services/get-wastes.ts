import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { WastesResponse } from "@/types/waste";

export interface WastesQueryParams {
  offset?: number;
  limit?: number;
}

export async function getWastes({
  limit = 10,
  offset = 1,
}: WastesQueryParams): Promise<APIResponse<WastesResponse>> {
  const response = await fetch(
    `${env.API_URL}/wastes?limit=${limit}&offset=${offset - 1}`
  );

  return response.json();
}
