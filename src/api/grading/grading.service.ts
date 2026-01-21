import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  GradeListResponse,
  StudentGrade,
  SaveGradeRequest,
  BulkSaveGradeRequest
} from './grading.models';

@Injectable({ providedIn: 'root' })
export class GradingService extends BaseApiService {

  getGradeScale() {
    return this.get('/api/teacher/grading/grade-scale');
  }

  getStudentGrades(
    classId: number,
    subjectId: number,
    termId: number,
    nextPaginationId: number = 0,
    fetchSize: number = 10
  ) {
    return this.get<GradeListResponse>('/api/teacher/grading/grades', {
      classId,
      subjectId,
      termId,
      nextPaginationId,
      fetchSize
    });
  }

  getStudentGrade(studentId: number, subjectId: number, termId: number) {
    return this.get<StudentGrade>('/api/teacher/grading/grades/detail', {
      studentId,
      subjectId,
      termId
    });
  }

  saveGrade(payload: SaveGradeRequest) {
    return this.post<{ message: string }>('/api/teacher/grading/grades', payload);
  }

  bulkSaveGrades(payload: BulkSaveGradeRequest) {
    return this.post<{ message: string; updated_count: number }>('/api/teacher/grading/grades/bulk', payload);
  }

  publishGrades(classId: number, subjectId: number, termId: number) {
    return this.post<{ message: string }>('/api/teacher/grading/grades/publish', {
      classId,
      subjectId,
      termId
    });
  }

  downloadGradeSheet(classId: number, subjectId: number, termId: number) {
    return this.get<any>('/api/teacher/grading/grades/download', {
      classId,
      subjectId,
      termId
    });
  }
}
