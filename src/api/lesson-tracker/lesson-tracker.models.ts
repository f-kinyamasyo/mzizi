export interface LessonEntry {
  lesson_id: number;
  date: string;
  topic: string;
  class_id: number;
  subject_id: number;
  duration: number;
  content_covered: string;
  teaching_aids_used: string;
  students_absent: number;
  homework_given: string;
  notes: string;
}

export interface LessonTrackerListResponse {
  results: LessonEntry[];
  pagination?: {
    has_more: boolean;
    next_page_cursor: number;
    total_count: number;
  };
}

export interface CreateLessonEntryRequest {
  date: string;
  topic: string;
  class_id: number;
  subject_id: number;
  duration: number;
  content_covered: string;
  teaching_aids_used?: string;
  students_absent?: number;
  homework_given?: string;
  notes?: string;
}
