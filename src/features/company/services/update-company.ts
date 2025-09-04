import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { UpdateCompanyResponse } from "@/types/company";

export interface UpdateCompanyRequest {
  name?: string;
  industry?: string;
  country?: string;
}

export async function updateCompany(
  companyId: number,
  request: UpdateCompanyRequest
): Promise<APIResponse<UpdateCompanyResponse>> {
  const response = await fetch(`${env.API_URL}/companies/${companyId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  return response.json();
}
