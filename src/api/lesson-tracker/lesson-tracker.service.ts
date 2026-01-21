import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  LessonTrackerListResponse,
  LessonEntry,
  CreateLessonEntryRequest
} from './lesson-tracker.models';

@Injectable({ providedIn: 'root' })
export class LessonTrackerService extends BaseApiService {

  getLessonEntries(
    classId: number,
    subjectId: number,
    fromDate?: string,
    toDate?: string,
    nextPaginationId: number = 0,
    fetchSize: number = 10
  ) {
    return this.get<LessonTrackerListResponse>('/api/teacher/lesson-tracker', {
      classId,
      subjectId,
      fromDate,
      toDate,
      nextPaginationId,
      fetchSize
    });
  }

  getLessonDetail(lessonId: number) {
    return this.get<LessonEntry>('/api/teacher/lesson-tracker/detail', {
      lessonId
    });
  }

  createLessonEntry(payload: CreateLessonEntryRequest) {
    return this.post<{ id: number; message: string }>('/api/teacher/lesson-tracker', payload);
  }

  updateLessonEntry(lessonId: number, payload: Partial<CreateLessonEntryRequest>) {
    return this.put<{ message: string }>(`/api/teacher/lesson-tracker/${lessonId}`, payload);
  }

  deleteLessonEntry(lessonId: number) {
    return this.delete<{ message: string }>(`/api/teacher/lesson-tracker/${lessonId}`);
  }
}
