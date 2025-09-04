export interface Company {
  id: number;
  created_at: string;
  updated_at: string | null;
  name: string;
  industry: string;
  country: string;
}

export interface AiGenerateCompanyResponse {
  ai: Company;
}

export interface CompaniesResponse {
  companies: Company[];
  total: number;
}

export interface CreateCompanyResponse {
  company: Company;
}

export interface GetCompanyByIdResponse {
  company: Company;
}

export interface UpdateCompanyResponse {
  company: Company;
}
