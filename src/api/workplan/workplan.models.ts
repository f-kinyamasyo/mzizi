export interface WorkPlan {
  workPlanID: number;
  term: string;
  year: string;
  strand: string;
  subStrand: string;
}

export interface WorkPlanListResponse {
  results: WorkPlan[];
  pagination?: {
    has_more: boolean;
    next_page_cursor: number;
    total_count: number;
  };
}

export interface WorkPlanDetail {
  workPlanID: number;
  term: string;
  year: string;
  strand: string;
  subStrand: string;
  description?: string;
  status?: string;
}
