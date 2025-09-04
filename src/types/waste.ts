export interface Waste {
  id: number;
  created_at: string;
  updated_at: string | null;
  date: string;
  type: string;
  weight: number;
  location: string;
  company_id: number;
}

export interface AiGenerateWasteResponse {
  ai: Waste;
}

export interface WastesResponse {
  wastes: Waste[];
  total: number;
}

export interface CreateWasteResponse {
  waste: Waste;
}

export interface GetWasteByIdResponse {
  waste: Waste;
}

export interface UpdateWasteResponse {
  waste: Waste;
}
