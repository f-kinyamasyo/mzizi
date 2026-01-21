import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { CreateDiaryPayload } from './diary.models';

@Injectable({ providedIn: 'root' })
export class DiaryService {

  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  list(
    schoolId: number,
    classId: number,
    streamId: number,
    unitId: number,
    curriculumTypeId: number,
    nextCursorId = 0,
    totalItems = 10,
    diaryEntryStatusId = 1,
    search = ''
  ) {
    return this.http.get<any>(
      `${this.baseUrl}/api/teacher/diary/list/${schoolId}/${classId}/${streamId}/${unitId}/${curriculumTypeId}`,
      {
        params: {
          nextCursorId,
          totalItems,
          diaryEntryStatusId,
          search
        }
      }
    );
  }

  create(
    schoolId: number,
    classId: number,
    streamId: number,
    payload: CreateDiaryPayload
  ) {
    const form = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        form.append(key, value as any);
      }
    });

    return this.http.post(
      `${this.baseUrl}/api/teacher/diary/create/${schoolId}/${classId}/${streamId}`,
      form
    );
  }

  update(
    diaryEntryId: number,
    schoolId: number,
    classId: number,
    streamId: number,
    payload: CreateDiaryPayload
  ) {
    const form = new FormData();
    form.append('diaryEntryId', String(diaryEntryId));

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        form.append(key, value as any);
      }
    });

    return this.http.put(
      `${this.baseUrl}/api/teacher/diary/update/${schoolId}/${classId}/${streamId}`,
      form
    );
  }

  
}
