// Filter options
export interface DurationType {
  id: number;
  name: string;
  value: string;
}

export interface FilterOption {
  name: string;
  value: number;
}

export interface PeriodType {
  id: number;
  name: string;
}

export interface PriorityLevel {
  level_id: string;
  level_name: string;
}

export interface StaffMember {
  staff_id: number;
  staff_name: string;
}

export interface StaffListResponse {
  results: StaffMember[];
  pagination: {
    has_more: boolean;
    next_page_cursor: number;
    total_count: number;
  };
}

// Task models
export interface Task {
  task_id: number;
  task_name: string;
  task_duration: string;
  task_status: string;
}

export interface TaskListResponse {
  results: Task[];
  pagination: {
    hasMore: boolean;
    nextPageCursor: number;
    totalCount: number;
  };
}

export interface TaskDetail {
  task_id: string;
  name: string;
  description: string;
  duration: string;
  main_task: string;
  priority_level: string;
  assigned_by: string;
  attachment_url: string;
  assigned_to: string;
  task_status: string;
  staff_response_on_task: string;
}

export interface TaskDocument {
  title: string;
  description: string;
  document_url: string;
}

export interface TaskComment {
  comment_id: string;
  comment: string;
}

export interface SaveTaskRequest {
  taskName: string;
  mainTaskId: number;
  description?: string;
  durationTypeId: number;
  duration: number;
  periodRepeatTypeId: number;
  dueDate: string;
  periodRepeatEndDate: string;
  taskOwnerId: number;
  assigneeId: number;
  note?: string;
  priorityLevelId: number;
  isAdHocTask: number;
  taskId: number;
}

export interface SaveTaskResponse {
  task_id: number;
  task_name: string;
  task_duration: string;
  task_status: string | null;
}

export interface SaveCommentRequest {
  taskId: string;
  comment: string;
}

export interface ReassignTaskRequest {
  taskId: string;
  staffAssignedToId: number;
  Note: string;
}
