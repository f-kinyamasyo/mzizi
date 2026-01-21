export interface GradeScale {
  grade_id: string;
  grade_name: string;
  min_score: number;
  max_score: number;
  grade_points: number;
}

export interface StudentGrade {
  student_id: number;
  student_name: string;
  class_id: number;
  subject_id: number;
  subject_name: string;
  continuous_assessment_score: number;
  exam_score: number;
  total_score: number;
  grade: string;
  remarks: string;
}

export interface GradeListResponse {
  results: StudentGrade[];
  gradeScale: GradeScale[];
  pagination?: {
    has_more: boolean;
    next_page_cursor: number;
    total_count: number;
  };
}

export interface SaveGradeRequest {
  student_id: number;
  subject_id: number;
  continuous_assessment_score: number;
  exam_score: number;
  remarks?: string;
}

export interface BulkSaveGradeRequest {
  class_id: number;
  subject_id: number;
  term_id: number;
  grades: SaveGradeRequest[];
}
