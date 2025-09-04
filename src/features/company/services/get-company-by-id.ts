import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { GetCompanyByIdResponse } from "@/types/company";

export async function getCompanyById(
  id: number
): Promise<APIResponse<GetCompanyByIdResponse>> {
  const response = await fetch(`${env.API_URL}/companies/${id}`);

  return response.json();
}
