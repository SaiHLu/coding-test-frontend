import { env } from "@/config/env";

export async function deleteWaste(wasteId: number) {
  const response = await fetch(`${env.API_URL}/wastes/${wasteId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.json();
}
