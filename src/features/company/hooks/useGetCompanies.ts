import { generateQueryKey } from "@/lib/query-key";
import { useQuery } from "@tanstack/react-query";
import {
  getCompanies,
  type CompaniesQueryParams,
} from "../services/get-companies";

export function useGetCompanies({
  offset = 1,
  limit = 10,
}: CompaniesQueryParams) {
  return useQuery({
    queryKey: generateQueryKey("companies").list((offset + limit).toString()),
    queryFn: () =>
      getCompanies({
        offset,
        limit,
      }),
  });
}
