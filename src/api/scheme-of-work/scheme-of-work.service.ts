import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  SchemeOfWorkListResponse,
  SchemeOfWorkDetail,
  CreateSchemeOfWorkRequest
} from './scheme-of-work.models';

@Injectable({ providedIn: 'root' })
export class SchemeOfWorkService extends BaseApiService {

  getSchemeOfWorks(
    classId: number,
    subjectId: number,
    termId?: number,
    year?: number,
    search: string = ''
  ) {
    return this.get<SchemeOfWorkListResponse>('/api/teacher/scheme-of-work', {
      classId,
      subjectId,
      termId,
      year,
      search
    });
  }

  getSchemeOfWorkDetail(id: number) {
    return this.get<SchemeOfWorkDetail>('/api/teacher/scheme-of-work/detail', {
      id
    });
  }

  createSchemeOfWork(payload: CreateSchemeOfWorkRequest) {
    return this.post<{ id: number; message: string }>('/api/teacher/scheme-of-work', payload);
  }

  updateSchemeOfWork(id: number, payload: Partial<CreateSchemeOfWorkRequest>) {
    return this.put<{ message: string }>(`/api/teacher/scheme-of-work/${id}`, payload);
  }

  deleteSchemeOfWork(id: number) {
    return this.delete<{ message: string }>(`/api/teacher/scheme-of-work/${id}`);
  }

  publishSchemeOfWork(id: number) {
    return this.post<{ message: string }>(`/api/teacher/scheme-of-work/${id}/publish`, {});
  }
}
