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
