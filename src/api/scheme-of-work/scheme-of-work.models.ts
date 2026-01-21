export interface SchemeOfWork {
  id: number;
  title: string;
  subject: string;
  class_name: string;
  term: string;
  year: number;
  status: string;
  created_date: string;
  updated_date: string;
}

export interface SchemeOfWorkListResponse {
  results: SchemeOfWork[];
  pagination?: {
    has_more: boolean;
    next_page_cursor: number;
    total_count: number;
  };
}

export interface SchemeOfWorkDetail {
  id: number;
  title: string;
  subject: string;
  class_name: string;
  term: string;
  year: number;
  weeks: SchemeOfWorkWeek[];
  status: string;
}

export interface SchemeOfWorkWeek {
  week_number: number;
  topics: string[];
  resources: string[];
  assessment_methods: string[];
  notes: string;
}

export interface CreateSchemeOfWorkRequest {
  title: string;
  subject_id: number;
  class_id: number;
  term_id: number;
  year: number;
  weeks: SchemeOfWorkWeek[];
}
