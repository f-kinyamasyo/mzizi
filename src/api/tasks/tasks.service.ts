import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  DurationType,
  FilterOption,
  PeriodType,
  PriorityLevel,
  StaffListResponse,
  TaskListResponse,
  TaskDetail,
  TaskDocument,
  TaskComment,
  SaveTaskRequest,
  SaveTaskResponse,
  SaveCommentRequest,
  ReassignTaskRequest
} from './tasks.models';

@Injectable({ providedIn: 'root' })
export class TasksService extends BaseApiService {

  // Filter endpoints
  getDurationTypes() {
    return this.get<DurationType[]>('/api/teacher/tasks/duration-type');
  }

  getFilterOptions() {
    return this.get<FilterOption[]>('/api/teacher/tasks/filter-options');
  }

  getPeriodTypes() {
    return this.get<PeriodType[]>('/api/teacher/tasks/period-type');
  }

  getStaffList(schoolId: number, search: string = '', nextPaginationId: number = 0, fetchSize: number = 10) {
    return this.get<StaffListResponse>('/api/teacher/tasks/staff-list', {
      schoolid: schoolId,
      search,
      nextPaginationId,
      fetchSize
    });
  }

  getPriorityLevels() {
    return this.get<PriorityLevel[]>('/api/teacher/tasks/priority-levels');
  }

  // Task endpoints
  getAllTasks(search: string = '', status: number = 2, nextPaginationId: number = 0, fetchSize: number = 10) {
    return this.get<TaskListResponse>('/api/teacher/tasks/all', {
      search,
      status,
      nextPaginationId,
      fetchSize
    });
  }

  getTaskDetails(taskId: number) {
    return this.get<TaskDetail>('/api/teacher/tasks/details', {
      taskid: taskId
    });
  }

  getTaskDocuments(taskId: number) {
    return this.get<TaskDocument[]>('/api/teacher/tasks/documents', {
      taskid: taskId
    });
  }

  getTaskComments(taskId: number) {
    return this.get<TaskComment[]>('/api/teacher/tasks/comments', {
      taskid: taskId
    });
  }

  saveTask(payload: any) {
    // Note: This endpoint requires FormData for file uploads
    // It's better handled with custom HttpClient call if file is involved
    return this.post<SaveTaskResponse>('/api/teacher/tasks/save', payload);
  }

  saveComment(payload: SaveCommentRequest) {
    return this.post<void>('/api/teacher/tasks/comment/save', payload);
  }

  reassignTask(payload: ReassignTaskRequest) {
    return this.post<void>('/api/teacher/tasks/re-assign', payload);
  }

  updateTaskStatus(taskId: number, status: string) {
    return this.post<void>('/api/teacher/tasks/update-status', {
      taskId,
      status
    });
  }
}
