import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { CompaniesResponse } from "@/types/company";

export interface CompaniesQueryParams {
  offset?: number;
  limit?: number;
}

export async function getCompanies({
  limit = 10,
  offset = 1,
}: CompaniesQueryParams): Promise<APIResponse<CompaniesResponse>> {
  const response = await fetch(
    `${env.API_URL}/companies?limit=${limit}&offset=${offset - 1}`
  );

  return response.json();
}
