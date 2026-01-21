import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  WorkspaceListResponse,
  WorkspaceFolder,
  WorkspaceStats,
  WorkspaceItem
} from './teacher-workspace.models';

@Injectable({ providedIn: 'root' })
export class TeacherWorkspaceService extends BaseApiService {

  getWorkspaceItems(
    folderId?: number,
    search: string = '',
    nextPaginationId: number = 0,
    fetchSize: number = 10
  ) {
    return this.get<WorkspaceListResponse>('/api/teacher/workspace/items', {
      folderId,
      search,
      nextPaginationId,
      fetchSize
    });
  }

  getWorkspaceFolders() {
    return this.get<WorkspaceFolder[]>('/api/teacher/workspace/folders');
  }

  createFolder(folderName: string, parentId?: number) {
    return this.post<{ id: number; message: string }>('/api/teacher/workspace/folders', {
      folderName,
      parentId
    });
  }

  renameFolder(folderId: number, newName: string) {
    return this.put<{ message: string }>(`/api/teacher/workspace/folders/${folderId}`, {
      folderName: newName
    });
  }

  deleteFolder(folderId: number) {
    return this.delete<{ message: string }>(`/api/teacher/workspace/folders/${folderId}`);
  }

  uploadFile(payload: any) {
    return this.post<{ id: number; url: string; message: string }>('/api/teacher/workspace/upload', payload);
  }

  deleteFile(fileId: number) {
    return this.delete<{ message: string }>(`/api/teacher/workspace/files/${fileId}`);
  }

  shareFile(fileId: number, recipientIds: number[]) {
    return this.post<{ message: string }>(`/api/teacher/workspace/files/${fileId}/share`, {
      recipientIds
    });
  }

  getWorkspaceStats() {
    return this.get<WorkspaceStats>('/api/teacher/workspace/stats');
  }

  downloadFile(fileId: number) {
    return this.get('/api/teacher/workspace/files/download', { fileId });
  }
}
