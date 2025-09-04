import { env } from "@/config/env";

export async function deleteCompany(companyId: number) {
  const response = await fetch(`${env.API_URL}/companies/${companyId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.json();
}
