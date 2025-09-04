import { generateQueryKey } from "@/lib/query-key";
import { useQuery } from "@tanstack/react-query";
import { getWastes, type WastesQueryParams } from "../services/get-wastes";

export function useGetWastes({ offset = 1, limit = 10 }: WastesQueryParams) {
  return useQuery({
    queryKey: generateQueryKey("wastes").list((offset + limit).toString()),
    queryFn: () =>
      getWastes({
        offset,
        limit,
      }),
  });
}
