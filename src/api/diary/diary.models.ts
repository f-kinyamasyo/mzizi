export interface DiaryListItem {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  publishDate: string;
  expiryDate: string;
  isApproved: boolean;
}

export interface DiaryListResponse {
  results: DiaryListItem[];
  pagination: {
    nextCursorId: number;
    totalItems: number;
  };
}

export interface CreateDiaryPayload {
  curriculumTypeId: number;
  unitId: number;
  categoryId: number;
  title: string;
  description: string;
  dueDate: string;     // yyyy-MM-dd
  publishDate: string;
  expiryDate: string;
  isApproved?: boolean;
  studentId?: number;
  examTypeId?: number;
  youtubeVideoId?: string;
  externalLink?: string;
  file?: File;
}
