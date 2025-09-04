import { env } from "@/config/env";
import type { APIResponse } from "@/types/api";
import type { CreateCompanyResponse } from "@/types/company";

export interface CreateCompanyRequest {
  name: string;
  industry: string;
  country: string;
}

export async function createCompany(
  data: CreateCompanyRequest
): Promise<APIResponse<CreateCompanyResponse>> {
  const response = await fetch(`${env.API_URL}/companies`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}
